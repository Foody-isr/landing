"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Lang } from "@/lib/seo";
import { ui } from "@/lib/marketing/ui";
import FoodyLogo from "../brand/FoodyLogo";
import Icon from "./Icon";

const copy = {
  he: {
    counter: "בדלפק",
    cappuccino: "קפוצ׳ינו",
    croissant: "קרואסון",
    shop: "בקופה",
    cup: "ספל קרמיקה",
    coffee: "פולי קפה",
    collect: "לתשלום",
    settled: "התשלום התקבל",
    next: "לסיכום היומי",
    today: "מכירות היום",
    sales: "עסקאות",
    items: "פריטים",
    again: "מכירה חדשה",
    kds: "מסך המטבח כלול ב־Foody Kitchen",
    labels: {
      cart: "סל קנייה",
      checkout: "תשלום",
      report: "סיכום יומי",
      order: "הזמנה",
      pass: "במטבח",
      paid: "תשלום",
      cost: "עלות מנה",
      stock: "מלאי",
    },
    table: "שולחן 12",
    burger: "המבורגר הבית",
    drink: "לימונדה",
    total: "סה״כ",
    guest1: "סועד ראשון",
    guest2: "סועד שני",
    send: "שליחה למטבח",
    paid: "החשבון שולם",
    sample: "להמחשה בלבד",
    preview: "תצוגה לדוגמה",
    enlarge: "הגדלת צילום המסך",
    pass: "מסך המטבח עם כרטיסי הזמנות פתוחים, כולל הזמנה 12",
    cost: "עלות חומרי הגלם ביחס למחיר של מנה ב־Foody Kitchen",
    stock: "רשימת חומרי הגלם במלאי ב־Foody Kitchen",
  },
  fr: {
    counter: "Au comptoir",
    cappuccino: "Cappuccino",
    croissant: "Croissant",
    shop: "Boutique",
    cup: "Tasse",
    coffee: "Café en grains",
    collect: "Encaisser",
    settled: "Vente réglée",
    next: "Voir le bilan",
    today: "Aujourd’hui",
    sales: "Ventes",
    items: "Articles",
    again: "Recommencer",
    kds: "Écran cuisine inclus dans Foody Kitchen",
    labels: {
      cart: "Panier",
      checkout: "Paiement",
      report: "Bilan du jour",
      order: "Commande",
      pass: "En cuisine",
      paid: "Paiement",
      cost: "Coût matière",
      stock: "Stocks",
    },
    table: "Table 12",
    burger: "Burger maison",
    drink: "Limonade",
    total: "Total",
    guest1: "Premier couvert",
    guest2: "Deuxième couvert",
    send: "Envoyer en cuisine",
    paid: "Addition réglée",
    sample: "Simulation",
    preview: "Données de démo",
    enlarge: "Agrandir la capture",
    pass: "Écran du passe avec les bons en cours, dont la commande 12",
    cost: "Coût des ingrédients par rapport au prix du plat dans Foody Kitchen",
    stock: "Inventaire des ingrédients dans Foody Kitchen sur mobile",
  },
  en: {
    counter: "Counter",
    cappuccino: "Cappuccino",
    croissant: "Croissant",
    shop: "Shop",
    cup: "Mug",
    coffee: "Coffee beans",
    collect: "Take payment",
    settled: "Payment received",
    next: "See daily sales",
    today: "Today",
    sales: "Sales",
    items: "Items",
    again: "Start over",
    kds: "Kitchen display included with Foody Kitchen",
    labels: {
      cart: "Basket",
      checkout: "Payment",
      report: "Daily sales",
      order: "Order",
      pass: "Kitchen",
      paid: "Payment",
      cost: "Food cost",
      stock: "Inventory",
    },
    table: "Table 12",
    burger: "House burger",
    drink: "Lemonade",
    total: "Total",
    guest1: "First guest",
    guest2: "Second guest",
    send: "Send to kitchen",
    paid: "Bill paid",
    sample: "Illustration",
    preview: "Sample data",
    enlarge: "Enlarge screenshot",
    pass: "Open tickets at the kitchen pass, including order 12",
    cost: "Ingredient cost compared with menu price in Foody Kitchen",
    stock: "Ingredient inventory in Foody Kitchen on mobile",
  },
} as const;

const scenes = {
  cart: "retail-israel",
  checkout: "retail-israel",
  report: "epicerie-marche",
  order: "service-tel-aviv",
  paid: "paiement-terrasse",
  pass: "cuisine-service",
  cost: "kitchen-israel",
  stock: "service-comptoir",
};
const cafePhotos = [
  "cafe-israel",
  "paiement-terrasse",
  "comptoir-cafe",
] as const;
const journeys = {
  cafe: ["cart", "checkout", "report"],
  counter: ["cart", "checkout", "report"],
  service: ["order", "pass", "paid"],
  management: ["cost", "pass", "stock"],
} as const;

type View = keyof typeof scenes;

function capture(view: View, lang: Lang) {
  if (view === "pass")
    return "/assets/help-guides/kitchen-displays/tickets-" + lang + ".webp";
  const file =
    view === "cost"
      ? lang === "he"
        ? "food-cost-he-dark"
        : "food-cost-fr"
      : lang === "he"
        ? "stock-workspace-he-dark"
        : "stock-workspace-fr-mobile";
  return "/assets/product/" + file + ".png";
}

/** A fixed counter sale can be replayed without sending a transaction. */
function CounterSale({
  lang,
  cafe,
  step,
  advance,
}: {
  lang: Lang;
  cafe: boolean;
  step: number;
  advance: () => void;
}) {
  const t = copy[lang];
  const report = step === 2;
  const [first, second] = cafe ? [16, 14] : [45, 38];
  const total = first + second;
  return (
    <div className="showcase-bill">
      <div>
        <strong>{report ? t.today : cafe ? t.counter : t.shop}</strong>
        <FoodyLogo variant="lockup" width={68} decorative />
      </div>
      <div>
        <span>{report ? t.sales : cafe ? t.cappuccino : t.cup}</span>
        <bdi>{report ? "1" : first + " ₪"}</bdi>
      </div>
      <div>
        <span>{report ? t.items : cafe ? t.croissant : t.coffee}</span>
        <bdi>{report ? "2" : second + " ₪"}</bdi>
      </div>
      <div>
        <strong>{t.total}</strong>
        <strong>
          <bdi>{total} ₪</bdi>
        </strong>
      </div>
      {step === 1 && (
        <p>
          <Icon name="check" />
          {t.settled}
        </p>
      )}
      <button type="button" onClick={advance}>
        {step === 0 ? t.collect : report ? t.again : t.next}
        <Icon name={report ? "reset" : "arrow"} className="directional" />
      </button>
    </div>
  );
}

/** A local bill illustration and unmodified demo captures. No connection to ordering or payments. */
export default function ServiceShowcase({
  lang,
  journey,
  priority = false,
}: {
  lang: Lang;
  journey: keyof typeof journeys;
  priority?: boolean;
}) {
  const t = copy[lang];
  const [index, setIndex] = useState(0);
  const choices =
    lang === "en" && journey === "management"
      ? (["pass", "cost", "stock"] as const)
      : journeys[journey];
  const view = choices[index];
  const label = (key: View) =>
    journey === "cafe" && key === "cart" ? t.counter : t.labels[key];
  const photo =
    journey === "cafe"
      ? cafePhotos[index]
      : journey === "management" && view === "pass"
        ? "kitchen-israel"
        : scenes[view];
  const dialog = useRef<HTMLDialogElement>(null);
  const focusKitchen = useRef(false);
  const counter = view === "cart" || view === "checkout" || view === "report";
  const sample = counter || view === "order" || view === "paid";
  const note = sample
    ? t.sample
    : lang === "en" && view !== "pass"
      ? "Sample data · French interface"
      : view === "pass" && journey === "service"
        ? t.kds
        : t.preview;
  const path = capture(view, lang);
  const width =
    view === "pass"
      ? 1536
      : view === "cost" && lang !== "he"
        ? 1920
        : view === "stock" && lang !== "he"
          ? 375
          : 1440;
  const height =
    view === "pass" ? 930 : view === "cost" && lang !== "he" ? 1080 : 1000;
  const mobile = view === "stock" && lang !== "he";
  const paid = view === "paid";

  return (
    <figure className="showcase" data-showcase={journey}>
      <div className="showcase-scene" data-view={view}>
        <Image
          className="showcase-photo"
          src={`/assets/marketing/${photo}.webp`}
          alt=""
          fill
          sizes="(max-width: 820px) 94vw, (max-width: 1440px) 50vw, 700px"
          priority={priority && index === 0}
          fetchPriority={priority && index === 0 ? "high" : "auto"}
          loading={
            priority && index === 0 ? undefined : index ? "eager" : "lazy"
          }
        />
        {counter ? (
          <CounterSale
            lang={lang}
            cafe={journey === "cafe"}
            step={index}
            advance={() => setIndex((index + 1) % choices.length)}
          />
        ) : sample ? (
          <div className="showcase-bill" key={view}>
            <div>
              <strong>{t.table}</strong>
              <FoodyLogo variant="lockup" width={68} decorative />
            </div>
            <div>
              <span>{paid ? t.guest1 : t.burger}</span>
              <bdi>{paid ? 42 : 68} ₪</bdi>
            </div>
            <div>
              <span>{paid ? t.guest2 : t.drink}</span>
              <bdi>{paid ? 42 : 16} ₪</bdi>
            </div>
            <div>
              <strong>{t.total}</strong>
              <strong>
                <bdi>84 ₪</bdi>
              </strong>
            </div>
            {paid ? (
              <p>
                <Icon name="check" />
                {t.paid}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => {
                  focusKitchen.current = true;
                  setIndex(1);
                }}
              >
                {t.send}
                <Icon name="arrow" className="directional" />
              </button>
            )}
          </div>
        ) : (
          <>
            <button
              className={"showcase-screen" + (mobile ? " showcase-mobile" : "")}
              key={view}
              ref={(node) => {
                if (node && focusKitchen.current) {
                  focusKitchen.current = false;
                  node.focus({ preventScroll: true });
                }
              }}
              type="button"
              aria-haspopup="dialog"
              aria-label={t.enlarge + " · " + t[view]}
              onClick={() => dialog.current?.showModal()}
            >
              <Image
                src={path}
                alt={t[view]}
                width={width}
                height={height}
                unoptimized
                priority={priority && index === 0}
                loading={index ? "eager" : undefined}
              />
              <span>
                <Icon name="search" />
              </span>
            </button>
            <dialog
              className="showcase-zoom"
              ref={dialog}
              aria-label={t[view]}
              onClick={(event) => {
                if (event.target === event.currentTarget)
                  dialog.current?.close();
              }}
            >
              <div>
                <span>
                  {t[view]} · {note}
                </span>
                <button
                  type="button"
                  aria-label={ui[lang].close}
                  onClick={() => dialog.current?.close()}
                >
                  <Icon name="close" />
                </button>
              </div>
              <Image
                src={path}
                alt={t[view]}
                width={width}
                height={height}
                unoptimized
                loading="eager"
              />
            </dialog>
          </>
        )}
        <span
          className="showcase-caption"
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="visually-hidden">{label(view)} · </span>
          {note}
        </span>
      </div>
      <figcaption className="showcase-steps">
        {choices.map((key, i) => (
          <button
            type="button"
            key={key}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {label(key)}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
