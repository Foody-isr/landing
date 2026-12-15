"use client";
import { marketing } from "@/lib/marketing/content";
import { discovery, foodPath, toolsPath } from "@/lib/marketing/discovery";
import { useEffect, useRef, useState } from "react";
import FoodyLogo from "./brand/FoodyLogo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { productNavigation, routes, ui } from "@/lib/marketing/ui";
import Icon from "./marketing/Icon";
import ProductLinks from "./marketing/ProductLinks";

/** Responsive navigation with keyboard-accessible solution disclosure. */
export default function Navbar({
  selectedOffer = "",
}: {
  selectedOffer?: string;
}) {
  const { lang, localePath } = useI18n();
  const t = ui[lang];
  const pathname = usePathname();
  const suffix = selectedOffer
    ? "?offer=" + encodeURIComponent(selectedOffer)
    : "";
  const subpath = pathname.slice(lang.length + 1);
  const product = productNavigation.find(
    (n) => n.href === subpath || (n.detail && routes[n.detail] === subpath),
  );
  const plan =
    product?.plan ?? (subpath === routes.retail ? "retail" : undefined);
  const request = localePath("/contact") + (plan ? "?offer=" + plan : suffix);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function dismiss(event: MouseEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("click", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t.skip}
      </a>
      <header className="site-header no-print" ref={header}>
        <nav className="shell header-inner" aria-label={t.menu}>
          <Link
            href={localePath("/")}
            aria-label="Foody"
            className="brand brand-lockup"
            dir="ltr"
            onClick={() => setOpen(false)}
          >
            <FoodyLogo
              variant="symbol"
              width={30}
              className="brand-symbol"
              decorative
            />
            <FoodyLogo width={67.5} className="brand-wordmark" decorative />
          </Link>
          <button
            ref={trigger}
            className="solutions-toggle"
            aria-expanded={open}
            aria-controls="solutions-menu"
            onClick={() => setOpen(!open)}
          >
            <span className="desktop-label">{t.solutions}</span>
            <span className="mobile-label">{open ? t.close : t.menu}</span>
            <Icon name={open ? "close" : "chevron"} />
          </button>
          <Link
            className="desktop-nav"
            href={localePath(routes.restaurants)}
            aria-current={
              pathname === localePath(routes.restaurants) ? "page" : undefined
            }
            onClick={() => setOpen(false)}
          >
            {{ he: "מסעדות", fr: "Restaurants", en: "Restaurants" }[lang]}
          </Link>
          <Link
            className="desktop-nav"
            href={localePath(toolsPath)}
            aria-current={
              pathname === localePath(toolsPath) ? "page" : undefined
            }
            onClick={() => setOpen(false)}
          >
            {discovery[lang].tools}
          </Link>
          <Link
            className="desktop-nav"
            href={localePath("/pricing")}
            aria-current={
              pathname === localePath("/pricing") ? "page" : undefined
            }
            onClick={() => setOpen(false)}
          >
            {t.pricing}
          </Link>
          <div className="header-actions">
            <div className="locale-switch" aria-label={t.language} dir="ltr">
              {(["he", "en", "fr"] as const).map((l) => (
                <Link
                  key={l}
                  href={`/${l}${pathname.replace(/^\/(he|en|fr)(?=\/|$)/, "") || ""}${suffix}`}
                  hrefLang={l}
                  lang={l}
                  aria-label={{ he: "עברית", en: "English", fr: "Français" }[l]}
                  aria-current={l === lang ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {l === "he" ? "עב" : l.toUpperCase()}
                </Link>
              ))}
            </div>
            <a className="login-link" href="https://admin.foody-pos.co.il">
              {t.login}
            </a>
            <Link
              className="button button-dark button-small header-cta"
              href={request}
              onClick={() => setOpen(false)}
            >
              {t.demo}
            </Link>
          </div>
        </nav>
        <div
          className="mega-menu"
          id="solutions-menu"
          hidden={!open}
          onBlur={(event) => {
            if (
              event.relatedTarget &&
              !header.current?.contains(event.relatedTarget)
            )
              setOpen(false);
          }}
        >
          <div className="shell mega-grid">
            <div>
              <p className="nav-group-label">{t.products}</p>
              <ProductLinks lang={lang} onNavigate={() => setOpen(false)} />
            </div>
            <div>
              <p className="nav-group-label">{t.businesses}</p>
              {(["restaurants", "chains", "retail"] as const).map((key, i) => (
                <Link
                  href={localePath(routes[key])}
                  key={key}
                  onClick={() => setOpen(false)}
                >
                  <Icon name={(["restaurant", "chain", "shop"] as const)[i]} />
                  {t[key]}
                </Link>
              ))}
              <Link href={localePath(foodPath)} onClick={() => setOpen(false)}>
                {discovery[lang].all}
              </Link>
              <p className="nav-group-label nav-group-spaced">
                {t.hardwarePayments}
              </p>
              {(["hardware", "equipment", "payments"] as const).map((key) => (
                <Link
                  href={localePath(routes[key])}
                  key={key}
                  onClick={() => setOpen(false)}
                >
                  {t[key]}
                </Link>
              ))}
            </div>
            <div className="menu-feature">
              <strong>{marketing[lang].home.storyTitle}</strong>
              <p>{marketing[lang].home.photoLabel}</p>
              <Link href={localePath("/about")} onClick={() => setOpen(false)}>
                {marketing[lang].home.storyLink}
                <Icon name="arrow" className="directional" />
              </Link>
            </div>
            <div className="menu-utility">
              <Link href={request} onClick={() => setOpen(false)}>
                {t.demo}
              </Link>
              <Link
                href={localePath("/pricing")}
                onClick={() => setOpen(false)}
              >
                {t.pricing}
              </Link>
              <Link href={localePath(toolsPath)} onClick={() => setOpen(false)}>
                {discovery[lang].tools}
              </Link>
              <Link href={localePath("/help")} onClick={() => setOpen(false)}>
                {t.help}
              </Link>
              <a href="https://admin.foody-pos.co.il">{t.login}</a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
