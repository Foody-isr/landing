"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n/context";
import { marketing } from "@/lib/marketing/content";
import { discovery, foodPath, serviceNames, serviceSlugs, toolsPath } from "@/lib/marketing/discovery";
import { moduleLabels, productNavigation, routes, ui } from "@/lib/marketing/ui";
import FoodyLogo from "./brand/FoodyLogo";
import Icon from "./marketing/Icon";

const labels = {
  fr: {
    sectors: "Secteurs d’activité", products: "Produits", hardware: "Matériel",
    pricing: "Tarification", resources: "Ressources", login: "Se connecter",
    support: "Assistance", restaurant: "Restaurants", retail: "Commerces",
    back: "Retour", explore: "Découvrir",
  },
  en: {
    sectors: "Industries", products: "Products", hardware: "Hardware",
    pricing: "Pricing", resources: "Resources", login: "Sign in",
    support: "Support", restaurant: "Restaurants", retail: "Retail",
    back: "Back", explore: "Explore",
  },
  he: {
    sectors: "סוגי עסקים", products: "מוצרים", hardware: "ציוד",
    pricing: "מחירים", resources: "משאבים", login: "כניסה",
    support: "תמיכה", restaurant: "מסעדות", retail: "חנויות",
    back: "חזרה", explore: "מידע נוסף",
  },
};
const serviceIcons = { "coffee-shop": "coffee", pizzeria: "pizza", "quick-service": "quick", bakery: "bread" } as const;
const languages = { he: "עברית", en: "English", fr: "Français" };
const sections = ["sectors", "products", "hardware", "pricing", "resources"] as const;
type Panel = Exclude<(typeof sections)[number], "pricing">;
const desktop = "(min-width: 1024px)";
const equipment = [
  ["victa-mini-v2", "Victa Mini", routes.hardware],
  ["victa-portable-v2", "Victa Portable", routes.hardware + "#models"],
  ["epson-tm-u220ii", "Epson TM-U220II", routes.equipment],
  ["star-mc-print3", "Star mC-Print3", routes.equipment + "#models"],
] as const;

/** Shared navigation for the storefront, tools, pricing and help center. */
export default function Navbar({ selectedOffer = "" }: { selectedOffer?: string }) {
  const { lang, localePath } = useI18n();
  const path = usePathname().slice(lang.length + 1);
  const t = ui[lang];
  const nav = labels[lang];
  const product = productNavigation.find(
    (n) => n.href === path || (n.detail && routes[n.detail] === path),
  );
  const plan = product?.plan ?? (path === routes.retail ? "retail" : selectedOffer);
  const request = localePath("/contact") + (plan ? "?offer=" + encodeURIComponent(plan) : "");
  const suffix = selectedOffer ? "?offer=" + encodeURIComponent(selectedOffer) : "";
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [branch, setBranch] = useState("");
  const [language, setLanguage] = useState(false);
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const hover = useRef<number | undefined>(undefined);

  function cancelHover() {
    window.clearTimeout(hover.current);
  }
  const show = useCallback((next: Panel | null) => {
    cancelHover();
    setPanel(next);
    setBranch("");
    setLanguage(false);
  }, []);
  const close = useCallback(() => {
    show(null);
    setOpen(false);
  }, [show]);
  function schedule(next: Panel | null, pointer: string) {
    if (pointer !== "mouse" || !matchMedia(desktop).matches) return;
    cancelHover();
    hover.current = window.setTimeout(() => show(next), next ? 90 : 140);
  }
  // Allow a diagonal move to a link in the second column across adjacent rows.
  function rowEvents(key: string) {
    function preview(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      cancelHover();
      if (!branch || branch === key) setBranch(key);
      else hover.current = window.setTimeout(() => setBranch(key), 145);
    }
    return {
      onPointerEnter: preview,
      onPointerLeave: cancelHover,
      onPointerMove(event: PointerEvent) {
        const towardDetails = lang === "he" ? event.movementX < 0 : event.movementX > 0;
        if (branch && branch !== key && towardDetails) preview(event);
      },
      onFocus() { cancelHover(); setBranch(key); },
    };
  }
  function enter(key: Panel) {
    show(key);
    focus(`#nav-panel-${key} :is(a, button)`);
  }
  function focus(selector: string) {
    requestAnimationFrame(() => {
      const targets = header.current?.querySelectorAll<HTMLElement>(selector);
      Array.from(targets ?? []).find((el) => el.getClientRects().length)?.focus({ preventScroll: true });
    });
  }
  function back() {
    if (language) {
      setLanguage(false);
      focus(".nav-languages button");
    } else if (branch && open) {
      setBranch("");
      focus(`[aria-controls="nav-${branch}"]`);
    } else if (panel) {
      show(null);
      focus(`#nav-trigger-${panel}`);
    } else if (open) {
      close();
      toggle.current?.focus();
    }
  }

  // Keep the white surface continuous while the menu or a translation changes height.
  useLayoutEffect(() => {
    const box = drawer.current!;
    const content = box.querySelector<HTMLElement>(".nav-panel:not([hidden])");
    if (!content) {
      box.style.removeProperty("--panel-height");
      return;
    }
    const resize = () => box.style.setProperty("--panel-height", content.offsetHeight + "px");
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(content);
    return () => observer.disconnect();
  }, [panel]);

  useEffect(() => {
    const media = matchMedia(desktop);
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    media.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      cancelHover();
      media.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [close]);

  // The menu may have opened on hover, with keyboard focus still on the page.
  useEffect(() => {
    if (!open && !panel && !language) return;
    if (!open) window.addEventListener("scroll", close, { passive: true });
    function keys(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        back();
      } else if (event.key === "Tab" && open) {
        const items = Array.from(header.current!.querySelectorAll<HTMLElement>("button,a[href]"))
          .filter((el) => el.getClientRects().length && getComputedStyle(el).visibility === "visible");
        const first = items[0], last = items[items.length - 1];
        if (document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }
    }
    document.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("scroll", close);
      document.removeEventListener("keydown", keys);
    };
  });

  function group(key: string, title: string, href: string, links: ReactNode) {
    const active = branch === key;
    return (
      <li className="nav-family" key={key} data-product={key === "food" ? undefined : key}>
        <Link className="nav-direct" href={localePath(href)} {...rowEvents(key)}>{title}</Link>
        <button type="button" className="nav-deeper" aria-controls={`nav-${key}`}
          aria-expanded={active} onClick={() => { setBranch(key); focus(`#nav-${key} a`); }}>
          {title}
        </button>
        <div id={`nav-${key}`} className="nav-detail" hidden={!active} onPointerEnter={cancelHover}>
          <span className="nav-caption">{open ? title : nav.explore}</span>
          {links}
        </div>
      </li>
    );
  }

  const menus = {
    sectors: (
      <ul className="nav-families">
        {group("food", discovery[lang].sector, foodPath, <>
          <Link href={localePath(foodPath)}>{discovery[lang].all}</Link>
          <Link href={localePath(routes.restaurants)}><Icon name="restaurant" />{nav.restaurant}</Link>
          {serviceSlugs.map((slug) => (
            <Link key={slug} href={localePath(`${foodPath}/${slug}`)}>
              <Icon name={serviceIcons[slug]} />
              {serviceNames[lang][slug]}
            </Link>
          ))}
        </>)}
        {([["chains", t.chains], ["retail", nav.retail]] as const).map(([key, label]) =>
          <li className="nav-family" key={key}>
            <Link href={localePath(routes[key])} {...rowEvents("")}>{label}</Link>
          </li>
        )}
      </ul>
    ),
    products: (
      <ul className="nav-families">
        {productNavigation.map(({key, plan: id, href, detail}) => group(id, t[key], href, <>
          <Link href={localePath(href)}>
            <Icon name={id === "restaurant" ? "pos" : id === "ordering" ? "globe" : "kitchen"} />
            {moduleLabels[lang][id]}
          </Link>
          {detail && <Link href={localePath(routes[detail])}>
            <Icon name="tablet" />{t[detail]}<small>{t.included}</small>
          </Link>}
          <Link href={localePath(`/pricing#plan-${id}`)}><Icon name="tag" />{t.viewPlan}</Link>
          <Link href={localePath(`/contact?offer=${id}`)}><Icon name="chat" />{t.demo}</Link>
        </>))}
      </ul>
    ),
    hardware: (
      <div className="nav-equipment">
        {equipment.map(([image, label, href]) => (
          <Link key={image} href={localePath(href)}>
            <Image src={`/assets/marketing/${image}.webp`} alt="" width={88} height={68} />
            <span dir="ltr">{label}</span>
          </Link>
        ))}
        <Link href={localePath(routes.payments)}><Icon name="arrow" />{t.payments}</Link>
      </div>
    ),
    resources: (
      <div className="nav-resources">
        <Link href={localePath(toolsPath)}>{discovery[lang].tools}</Link>
        <Link href={localePath("/guides/restaurant-pos-israel")}>{t.buyingGuide}</Link>
        <Link href={localePath("/about")}>{marketing[lang].home.storyLink}</Link>
        <Link href={request}>{t.demo}</Link>
      </div>
    ),
  };

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <header className="site-header no-print" ref={header}
        onPointerLeave={(e) => { if (!language) schedule(null, e.pointerType); }}
        onClick={(e) => { if ((e.target as Element).closest("a")) close(); }}>
        <div className="nav-scrim" aria-hidden="true" data-visible={!!panel}
          onPointerEnter={(e) => schedule(null, e.pointerType)} onClick={close} />
        <nav className="foody-nav" aria-label={t.menu} data-open={open} data-panel={panel || ""} data-branch={!!branch}>
          <Link href={localePath("/")} className="nav-brand" aria-label="Foody"
            onPointerEnter={(e) => schedule(null, e.pointerType)}>
            <span dir="ltr">
              <FoodyLogo variant="symbol" monochrome width={22} decorative />
              <FoodyLogo variant="wordmark" monochrome width={60} decorative />
            </span>
          </Link>
          <button type="button" className="nav-back" aria-label={nav.back} onClick={back}>
            <Icon name="arrow" />
          </button>
          <button type="button" className="nav-toggle" ref={toggle} aria-label={open ? t.close : t.menu}
            aria-expanded={open} aria-controls="foody-navigation"
            onClick={() => { show(null); setOpen(!open); }}>
            <span /><span /><span />
          </button>
          <div id="foody-navigation" className="nav-links">
            <div className="nav-main">
              {sections.map((key) => key === "pricing" ? (
                <Link className="nav-top" key={key} href={localePath("/pricing")}
                  aria-current={path === "/pricing" ? "page" : undefined}
                  onPointerEnter={(e) => schedule(null, e.pointerType)}>{nav.pricing}</Link>
              ) : (
                <button key={key} id={`nav-trigger-${key}`} type="button" className="nav-top"
                  aria-controls={`nav-panel-${key}`} aria-expanded={panel === key}
                  onPointerEnter={(e) => schedule(key, e.pointerType)}
                  onPointerLeave={cancelHover}
                  onClick={(e) => {
                    if (panel === key) show(null);
                    else if (open || e.detail === 0) enter(key);
                    else show(key);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      enter(key);
                    }
                  }}>
                  {nav[key]}
                </button>
              ))}
              <div className="nav-account" onPointerEnter={(e) => schedule(null, e.pointerType)}>
                <a href="https://admin.foody-pos.co.il"><Icon name="account" />{nav.login}</a>
                <Link href={localePath("/help")}><Icon name="support" />{nav.support}</Link>
              </div>
            </div>
            <div className="nav-drawer" ref={drawer} onPointerEnter={cancelHover}>
              {sections.map((key) => key !== "pricing" && (
                <div id={`nav-panel-${key}`} key={key} className="nav-panel" hidden={key !== panel}
                  aria-labelledby={`nav-trigger-${key}`}>
                  <span className="nav-caption">{nav[key]}</span>
                  {menus[key]}
                </div>
              ))}
            </div>
            <div className="nav-mobile-actions">
              <Link href={localePath("/pricing")}>{t.pricing}</Link>
              <Link href={request}>{t.demo}</Link>
            </div>
          </div>
          <div className="nav-languages">
            <button type="button" aria-label={t.language} title={t.language}
              aria-expanded={language} aria-controls="foody-languages"
              onClick={() => { show(null); setLanguage(!language); }}>
              <Icon name="globe" />
            </button>
            <div id="foody-languages" hidden={!language}>
              {(["he", "en", "fr"] as const).map((code) => (
                <Link key={code} href={`/${code}${path}${suffix}`} hrefLang={code} lang={code}
                  aria-current={code === lang ? "page" : undefined}>
                  {languages[code]}{code === lang && <Icon name="check" />}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
