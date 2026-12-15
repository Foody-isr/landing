import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/seo";
import { companyCopy } from "@/lib/marketing/company";
import { marketing } from "@/lib/marketing/content";
import { moduleChoice, pricingRates } from "@/lib/marketing/pricing";
import { ABOUT_PATH } from "@/lib/marketing/resources";
import { productNavigation, routes, ui } from "@/lib/marketing/ui";
import Icon from "./Icon";

/** Country names and the public origin story share their source with About. */
export function FoundersStory({ lang }: { lang: Lang }) {
  const company = companyCopy[lang],
    home = marketing[lang].home;
  return (
    <section
      id="story"
      className="shell founders"
      aria-labelledby="story-title"
    >
      <div>
        <h2 id="story-title">{home.storyTitle}</h2>
        <p>{company.intro}</p>
        <Link className="text-link" href={`/${lang}${ABOUT_PATH}`}>
          {ui[lang].about}
          <Icon name="arrow" className="directional" />
        </Link>
      </div>
      <Image
        src="/assets/marketing/bistrot-france.webp"
        alt={company.imageAlt}
        width={1536}
        height={1024}
        sizes="(max-width: 780px) 94vw, (max-width: 1440px) 42vw, 565px"
      />
    </section>
  );
}

const labels = {
  he: {
    net: "לפני מע״מ",
    receipts: "מדפסות לקופה",
    short: "לחודש לפני מע״מ",
    budget: "כמה עולה להתחיל?",
    first: "חודש ראשון כולל הקמה",
    training: "כולל הגדרת קופה ומפת שולחנות, קליטת תפריט שתספקו והדרכה מרחוק.",
    extra:
      "ציוד, סליקה, מסך מטבח ותוספות בתשלום נפרד. שעות התמיכה וזמני המענה בפרימיום נקבעים בהצעה.",
    quote: "הצעת מחיר לחנות לפי מספר הקופות, הציוד וההקמה.",
    shop: "ציוד לחנות",
    period: "לחודש לסניף",
    includes: "רישוי לשתי עמדות קופה",
    setup: "הקמה חד־פעמית",
    tax: "המחירים לפני מע״מ.",
    premium: "תמיכת פרימיום לבחירה בהצעת מחיר",
    devices: "ציוד למסעדה",
    printers: "מדפסות למטבח ולקופה",
    payment: "מסופי תשלום של Verifone",
  },
  fr: {
    net: "HT",
    receipts: "Imprimantes de caisse",
    short: "HT/mois",
    budget: "Quel budget pour démarrer ?",
    first: "Premier mois avec mise en service",
    training:
      "Configuration de la caisse et du plan de salle, import du menu fourni et formation à distance inclus.",
    extra:
      "Matériel, paiements, écran cuisine et options en supplément. Le devis du support premium précise les horaires et les délais de réponse.",
    quote:
      "Devis boutique selon le nombre de caisses, le matériel et la mise en service.",
    shop: "Équiper sa boutique",
    period: "par mois et par établissement",
    includes: "2 licences de caisse incluses",
    setup: "Mise en service unique",
    tax: "Prix HT.",
    premium: "Support premium en option sur devis",
    devices: "Équiper son restaurant",
    printers: "Imprimantes de caisse et de cuisine",
    payment: "Terminaux de paiement Verifone",
  },
  en: {
    net: "excl. VAT",
    receipts: "Receipt printers",
    short: "per month excl. VAT",
    budget: "What does it cost to start?",
    first: "First month including setup",
    training:
      "Includes POS and floor plan setup, import of your existing menu and remote training.",
    extra:
      "Hardware, payment services, kitchen display and add-ons cost extra. The premium support quote specifies coverage hours and response times.",
    quote: "Shop quotes cover your number of registers, hardware and setup.",
    shop: "Shop hardware",
    period: "per month per location",
    includes: "2 active POS licences included",
    setup: "One-time setup",
    tax: "Prices exclude VAT.",
    premium: "Optional premium support by quote",
    devices: "Restaurant hardware",
    printers: "Kitchen and receipt printers",
    payment: "Verifone payment terminals",
  },
};

/** Keep the currency label together in right-to-left and left-to-right text. */
function formatAmount(lang: Lang, value: number) {
  return <bdi>{value.toLocaleString(lang === "fr" ? "fr-FR" : "en-US")} ₪</bdi>;
}

function FirstMonth({
  lang,
  plan,
}: {
  lang: Lang;
  plan: "restaurant" | "ordering";
}) {
  const l = labels[lang];
  return (
    <p>
      <strong>
        {l.first} ·{" "}
        {formatAmount(
          lang,
          pricingRates[plan] +
            (plan === "restaurant"
              ? pricingRates.setup
              : pricingRates.orderingSetup),
        )}{" "}
        {l.net}
      </strong>
    </p>
  );
}

/** The first click can go straight to any of the three standalone offers. */
export function ModuleMenu({ lang }: { lang: Lang }) {
  const t = moduleChoice[lang];
  const l = labels[lang];
  const link = `/${lang}/pricing#`;
  return (
    <div className="module-menu">
      <nav aria-label={ui[lang].products}>
        {productNavigation.map(({ key, plan, href }) => (
          <Link
            key={plan}
            href={`/${lang}${href}`}
            data-module-link={plan}
            data-home-restaurant-link={plan === "restaurant" ? true : undefined}
          >
            <span>
              {t.links[plan]}
              <span className="visually-hidden"> · {ui[lang][key]}</span>
            </span>
            <strong>
              {formatAmount(lang, pricingRates[plan])}
              <span className="visually-hidden"> {t.unit}</span>
            </strong>
            <Icon name="arrow" className="directional" />
          </Link>
        ))}
      </nav>
      <details className="pos-budget">
        <summary>
          <span>{t.unit}</span>
          <span>
            {t.fees}
            <Icon name="chevron" />
          </span>
        </summary>
        <p>
          <a href={link + "plan-restaurant"}>
            <bdi>Foody Restaurant</bdi>
          </a>{" "}
          · {formatAmount(lang, pricingRates.restaurant)} {l.short}. {l.setup}{" "}
          {formatAmount(lang, pricingRates.setup)} {l.net}. {l.training}
        </p>
        <FirstMonth lang={lang} plan="restaurant" />
        <p>
          <bdi>Foody Online</bdi> · {formatAmount(lang, pricingRates.ordering)}{" "}
          {l.short}. {t.setupOnline}{" "}
          {formatAmount(lang, pricingRates.orderingSetup)} {l.net}.
        </p>
        <FirstMonth lang={lang} plan="ordering" />
        <p>
          <bdi>Foody Kitchen</bdi> · {formatAmount(lang, pricingRates.kitchen)}{" "}
          {l.short}. {t.setupKitchen}
        </p>
        <p>
          <a href={link + "setup-fees"}>{t.fees}</a> ·{" "}
          <a href={link + "premium-support"}>{l.premium}</a>.
        </p>
      </details>
    </div>
  );
}

/** Standalone onboarding prices and the scope of a third-party POS connection. */
export function StandalonePrice({
  lang,
  plan,
}: {
  lang: Lang;
  plan: "ordering" | "kitchen";
}) {
  const t = moduleChoice[lang],
    l = labels[lang];
  return (
    <div
      className="restaurant-price standalone-price"
      data-standalone-price={plan}
    >
      <p>
        <strong>
          {formatAmount(lang, pricingRates[plan])} {l.short}
        </strong>
        {" · "}
        <Link href={`/${lang}/pricing#setup-fees`}>
          {plan === "ordering" ? (
            <>
              {t.setupOnline} {formatAmount(lang, pricingRates.orderingSetup)}{" "}
              {l.net}
            </>
          ) : (
            t.setupKitchen
          )}
        </Link>
      </p>
      <details className="pos-budget" data-external-pos>
        <summary>
          {t.external} <Icon name="chevron" />
        </summary>
        <p>{plan === "ordering" ? t.orderingDetail : t.kitchenDetail}</p>
        <p>{t.check}</p>
        <p>
          <Link href={`/${lang}/contact?offer=${plan}`}>{t.ask}</Link>
        </p>
      </details>
    </div>
  );
}

/** This summary uses the same reviewed rates as the page's structured offer and FAQ. */
export function RestaurantPrice({ lang }: { lang: Lang }) {
  const l = labels[lang],
    link = "/" + lang + "/pricing#";
  return (
    <div className="restaurant-price">
      <p>
        <strong>
          {formatAmount(lang, pricingRates.restaurant)} {l.period}
        </strong>{" "}
        · {l.includes}
      </p>
      <p>
        <a href={link + "setup-fees"}>
          {l.setup} {formatAmount(lang, pricingRates.setup)}
        </a>{" "}
        · <a href={link + "premium-support"}>{l.premium}</a>. {l.tax}
      </p>
      <details className="pos-budget">
        <summary>
          {l.budget} <Icon name="chevron" />
        </summary>
        <FirstMonth lang={lang} plan="restaurant" />
        <p>
          {l.training} {l.extra}
        </p>
      </details>
    </div>
  );
}

export function ShopQuote({ lang }: { lang: Lang }) {
  return (
    <div className="shop-quote">
      <p>{labels[lang].quote}</p>
    </div>
  );
}

/** Keep the equipment catalogue available without taking over a software page. */
export function EquipmentLinks({
  lang,
  shop = false,
}: {
  lang: Lang;
  shop?: boolean;
}) {
  const l = labels[lang];
  return (
    <aside id="verifone" className="equipment-links">
      <div className="shell">
        <h2>{shop ? l.shop : l.devices}</h2>
        <Link href={`/${lang}${routes.hardware}`}>
          {l.payment}
          <Icon name="arrow" className="directional" />
        </Link>
        <Link href={`/${lang}${routes.equipment}`}>
          {shop ? l.receipts : l.printers}
          <Icon name="arrow" className="directional" />
        </Link>
      </div>
    </aside>
  );
}
