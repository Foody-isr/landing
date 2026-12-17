import { OpeningChecklist, TableService } from "./Hospitality";
import ServiceShowcase from "./ServiceShowcase";
import {
  EquipmentLinks,
  FoundersStory,
  RestaurantPrice,
  StandalonePrice,
  ShopQuote,
} from "./RestaurantSections";
import { SectorNavigation, ServiceDirectory } from "@/components/marketing/Discovery";
import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/seo";
import { SITE_URL } from "@/lib/seo";
import { marketing, type SolutionKey } from "@/lib/marketing/content";
import { ecosystem } from "@/lib/marketing/ecosystem";
import { getSolution } from "@/lib/marketing/solutions";
import { productNavigation, routes, ui } from "@/lib/marketing/ui";
import {
  CallToAction,
  FaqSection,
  HardwareDisplay,
  JsonLd,
  Providers,
} from "./Shared";
import {
  CompanionTeaser,
  OrderRouting,
  PrinterDetail,
  PrinterGallery,
  TableServiceSection,
  VoiceSection,
} from "./EcosystemSections";
import Experience from "./Experience";
import ProductDemo from "./ProductDemo";
import Icon from "./Icon";
import ProductMentions from "./ProductMentions";
import {
  comparisonCopy,
  TABIT_COMPARISON_PATH,
} from "@/lib/marketing/comparison";
import { moduleChoice, pricingRates } from "@/lib/marketing/pricing";
import { POS_APP_STORE_URL } from "@/lib/marketing/resources";
import AcquisitionWorkflow from "./AcquisitionWorkflow";
import { productLabel, productPath, type ProductSlug } from "@/lib/marketing/products";
import ProductScreenshots from "./ProductScreenshots";

function HeroVisual({ lang, page }: { lang: Lang; page: SolutionKey }) {
  if (page === "pos")
    return <ProductDemo lang={lang} copy={marketing[lang].demo} compact />;
  if (page === "ordering")
    return <Experience lang={lang} kind="ordering" />;
  if (page === "restaurants" || page === "kitchen") {
    return (
      <ServiceShowcase
        lang={lang}
        journey={page === "kitchen" ? "management" : "service"}
        priority
      />
    );
  }
  if (page === "retail")
    return <ServiceShowcase lang={lang} journey="counter" priority />;
  const scenes = {
    companion: "cuisine-service",
    payments: "comptoir-cafe",
    hardware: "paiement-terrasse",
    equipment: "ticket-au-passe",
    chains: "service-boulangerie",
  } as const;
  return (
    <Image
      src={`/assets/marketing/${scenes[page]}.webp`}
      alt=""
      width={1536}
      height={1024}
      priority
      fetchPriority="high"
      sizes="(max-width:820px) 93vw, (max-width:1440px) 50vw, 710px"
    />
  );
}

function ProductExample({ lang, page }: { lang: Lang; page: SolutionKey }) {
  if (page === "restaurants" || page === "pos") return null;
  if (page === "ordering")
    return (
      <Image src="/assets/marketing/service-comptoir.webp" alt=""
        width={1536} height={1024} className="ordering-counter"
        sizes="(max-width:820px) 93vw, 46vw" />
    );
  if (page === "payments")
    return <ServiceShowcase lang={lang} journey="service" />;
  if (page === "hardware" || page === "equipment")
    return (
      <div className="model-gallery" id="models">
        {page === "hardware" ? (
          <HardwareDisplay lang={lang} />
        ) : (
          <PrinterGallery lang={lang} />
        )}
        <p className="fine-print hardware-note">
          {page === "hardware"
            ? ui[lang].availability
            : ecosystem[lang].equipmentNote}
          {page === "hardware" && (
            <>{" "}<Link className="text-link" href={"/" + lang + "/pricing#hardware-and-payments"}>
              {{ he: "גם Victa Mobile מופיע במחירון המסופים", fr: "Voir aussi le tarif du Victa Mobile", en: "See pricing for the Victa Mobile, too" }[lang]}
            </Link></>
          )}
        </p>
      </div>
    );
  return (
    <Experience
      key={page}
      lang={lang}
      kind={page === "kitchen" ? "recipe" : page}
    />
  );
}

function PageStory({ lang, page }: { lang: Lang; page: SolutionKey }) {
  const t = ecosystem[lang];
  switch (page) {
    case "restaurants":
      return null;
    case "hardware":
      return (
        <>
          <TableServiceSection lang={lang} />
          <section className="shell provider-section">
            <Providers lang={lang} />
          </section>
        </>
      );
    case "equipment":
      return <PrinterDetail lang={lang} />;
    case "companion":
      return <VoiceSection lang={lang} />;
    case "ordering":
      return <OrderRouting lang={lang} />;
    case "payments":
      return (
        <section className="shell section-space">
          <Providers lang={lang} />
        </section>
      );
    case "retail":
      return (
        <>
          <section className="shell section-space chain-story">
            <div>
              <h2>{t.cloudTitle}</h2>
              <p>{t.cloudText}</p>
              <p className="fine-print">{t.cloudNote}</p>
              <Link className="text-link" href={`/${lang}${routes.pos}`}>
                {ui[lang].pos}
                <Icon name="arrow" className="directional" />
              </Link>
            </div>
            <Image
              src="/assets/marketing/epicerie-marche.webp"
              alt={ui[lang].retail}
              width={1536}
              height={1024}
              sizes="(max-width:800px) 92vw, 45vw"
            />
          </section>
          <EquipmentLinks lang={lang} shop />
        </>
      );
    case "kitchen":
      return <CompanionTeaser lang={lang} currentHref={routes[page]} />;
    case "chains":
      return (
        <section className="shell section-space chain-story">
          <div>
            <h2>{t.chainTitle}</h2>
            <p>{t.chainText}</p>
            <ul className="check-list">
              {t.supplierItems.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
            <Link className="text-link" href={`/${lang}${routes.companion}`}>
              {t.companionLink}
              <Icon name="arrow" className="directional" />
            </Link>
          </div>
          <Image
            src="/assets/marketing/cuisine-service.webp"
            alt={ui[lang].chains}
            width={1536}
            height={1024}
            sizes="(max-width:800px) 92vw, 45vw"
          />
        </section>
      );
    case "pos":
      return (
        <>
          <section className="platform-section section-space">
            <div className="shell pos-focus">
              <div className="section-heading split-heading">
                <h2>
                  {ui[lang].pos}
                  <br />
                  <span dir="ltr">iPad + Android</span>
                </h2>
                <div>
                  <p>{t.cloudText}</p>
                  <p className="fine-print">{t.cloudNote}</p>
                </div>
              </div>
              <ServiceShowcase lang={lang} journey="service" />
            </div>
          </section>
          <EquipmentLinks lang={lang} />
        </>
      );
  }
}

const features: Partial<Record<SolutionKey, ProductSlug[]>> = {
  restaurants: ["team", "shifts"],
  ordering: ["customers", "loyalty", "promotions"],
  payments: ["qr-ordering", "payment-links", "invoices"],
  kitchen: ["kitchen-display", "recipe-costing", "inventory"],
};

const related: Record<SolutionKey, SolutionKey[]> = {
  restaurants: ["pos", "ordering", "hardware", "kitchen"],
  chains: ["kitchen", "companion", "equipment"],
  retail: ["pos", "payments", "equipment"],
  pos: ["restaurants", "hardware", "equipment", "ordering"],
  kitchen: ["companion", "chains", "equipment"],
  ordering: ["kitchen", "equipment", "payments"],
  payments: ["hardware", "pos", "ordering"],
  hardware: ["restaurants", "pos", "equipment"],
  equipment: ["pos", "hardware", "companion"],
  companion: ["kitchen", "chains", "equipment"],
};

/** Localized acquisition page with a visual and narrative specific to each product. */
export default function SolutionPage({
  lang,
  page,
}: {
  lang: Lang;
  page: SolutionKey;
}) {
  const t = getSolution(lang, page);
  const u = ui[lang];
  const e = ecosystem[lang];
  const benefitIcons = page === "restaurants"
    ? (["pos", "users", "kitchen"] as const)
    : (["pos", "kitchen", "chart"] as const);
  const product = productNavigation.find((item) => item.href === routes[page]);
  const pageLabel = product ? u[product.key] : u[page];
  const offer = page === "companion" ? "kitchen" : page === "retail" ? "retail" : productNavigation.find(m=>m.href===routes[page] || (m.detail && routes[m.detail]===routes[page]))?.plan;
  // The device page and the restaurant page describe the same subscription.
  const softwarePage = page === "pos" ? "restaurants" : page;
  const softwareCopy = page === "pos" ? getSolution(lang, softwarePage) : t;
  const softwareOffer =
    softwarePage === "restaurants"
      ? {
          plan: "restaurant",
          entity: "restaurant-software",
          rate: pricingRates.restaurant,
          description: softwareCopy.faq[1].a,
          operatingSystem: "iPadOS, Android",
        }
      : softwarePage === "ordering"
        ? {
            plan: "ordering",
            entity: "ordering-software",
            rate: pricingRates.ordering,
            description: softwareCopy.faq[4].a,
            operatingSystem: "Web browser",
          }
        : softwarePage === "kitchen"
          ? {
              plan: "kitchen",
              entity: "kitchen-software",
              rate: pricingRates.kitchen,
              description: softwareCopy.faq[3].a,
              operatingSystem: "Web browser",
            }
          : null;
  return (
    <main id="main-content">
      {page === "restaurants" && <SectorNavigation lang={lang} restaurant />}
      {softwareOffer && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "@id": `${SITE_URL}/#${softwareOffer.entity}`,
            name: softwarePage === "restaurants" ? u.restaurantPlan : pageLabel,
            url: `${SITE_URL}/${lang}${routes[softwarePage]}`,
            description: softwareCopy.description,
            applicationCategory: "BusinessApplication",
            operatingSystem: softwareOffer.operatingSystem,
            inLanguage: ["he", "fr", "en"],
            ...(softwarePage === "restaurants" ? { sameAs: [POS_APP_STORE_URL] } : {}),
            publisher: {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Foody POS",
              url: SITE_URL,
            },
            offers: {
              "@type": "Offer",
              url: `${SITE_URL}/${lang}/pricing#plan-${softwareOffer.plan}`,
              price: softwareOffer.rate,
              priceCurrency: "ILS",
              description: softwareOffer.description,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: softwareOffer.rate,
                priceCurrency: "ILS",
                valueAddedTaxIncluded: false,
                unitText: "month",
              },
            },
          }}
        />
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Foody",
              item: `${SITE_URL}/${lang}`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: pageLabel,
              item: `${SITE_URL}/${lang}${routes[page]}`,
            },
          ],
        }}
      />
      <section className={`solution-hero shell solution-${page}`}>
        <div className="solution-hero-copy">
          <Link href={`/${lang}`} className="breadcrumb">
            {page === "restaurants" ? pageLabel : <>Foody / {pageLabel}</>}
          </Link>
          {page === "hardware" && (
            <span className="partner-pill">
              <span className="partner-dot" />
              {u.partner}
            </span>
          )}
          {page === "equipment" && (
            <span className="ecosystem-partner">{e.equipmentPartner}</span>
          )}
          <h1>{t.heading}</h1>
          <p>
            <ProductMentions lang={lang} currentHref={routes[page]}>
              {t.description}
            </ProductMentions>
          </p>
          {(page === "ordering" ||
            page === "kitchen" ||
            page === "restaurants") && (
            <p
              className="solution-offer-note"
              data-module-choice
              data-ordering-included={page === "ordering" ? true : undefined}
            >
              {page === "ordering" && <><strong>{moduleChoice[lang].orderingQuestion}</strong>{" "}</>}
              <ProductMentions lang={lang} currentHref={routes[page]}>
                {moduleChoice[lang][page]}
              </ProductMentions>
            </p>
          )}
          <div className="solution-actions">
            <Link className="button button-dark" href={`/${lang}/contact${offer?"?offer="+offer:""}`}>
              {u.demo}
              <Icon name="arrow" className="directional" />
            </Link>
            {(page === "hardware" || page === "equipment") && (
              <a className="text-link" href="#models">
                {
                  {
                    he: "להשוואת הדגמים",
                    fr: "Comparer les modèles",
                    en: "Compare models",
                  }[lang]
                }
              </a>
            )}
            {softwareOffer && (
              <Link
                className="text-link"
                href={`/${lang}/pricing#plan-${softwareOffer.plan}`}
              >
                {u.viewPlan}
              </Link>
            )}
          </div>
          {(page === "restaurants" || page === "pos") && (
            <RestaurantPrice lang={lang} />
          )}
          {(page === "ordering" || page === "kitchen") && (
            <StandalonePrice lang={lang} plan={page} />
          )}
          {page === "retail" && <ShopQuote lang={lang} />}
        </div>
        <div className="solution-hero-visual">
          <HeroVisual lang={lang} page={page} />
        </div>
      </section>

      {page === "restaurants" && (
        <>
          <TableService lang={lang} />
          <OpeningChecklist lang={lang} />
        </>
      )}
      <section className="shell section-space solution-features">
        <div
          className={`solution-intro${t.intro === t.description ? " intro-single" : ""}`}
        >
          <h2>{t.sectionTitle ?? t.title}</h2>
          {t.intro !== t.description && (
            <p>
              <ProductMentions lang={lang} currentHref={routes[page]}>
                {t.intro}
              </ProductMentions>
            </p>
          )}
        </div>
        <div
          className={
            page === "restaurants" || page === "pos"
              ? "feature-columns"
              : "product-features"
          }
        >
          <ProductExample page={page} lang={lang} />
          {t.features.map((feature, i) => (
            <div key={feature.title} className="product-benefit">
              {(page === "restaurants" || page === "pos") && (
                <Icon name={benefitIcons[i % benefitIcons.length]} />
              )}
              <h3>
                <ProductMentions lang={lang} currentHref={routes[page]}>
                  {feature.title}
                </ProductMentions>
              </h3>
              <p>
                <ProductMentions lang={lang} currentHref={routes[page]}>
                  {feature.text}
                </ProductMentions>
              </p>
            </div>
          ))}
        </div>
      </section>
      <PageStory lang={lang} page={page} />
      {page === "restaurants" && <FoundersStory lang={lang} />}
      {(page === "restaurants" ||
        page === "kitchen" ||
        page === "ordering" ||
        page === "pos") && <AcquisitionWorkflow lang={lang} page={page} />}
      {page === "kitchen" && <ProductScreenshots lang={lang} />}
      {page === "restaurants" && <ServiceDirectory lang={lang} />}
      <FaqSection lang={lang} items={t.faq} currentHref={routes[page]} />
      {page === "restaurants" && (
        <section className="shell related-section">
          <h2>{comparisonCopy[lang].linksTitle}</h2>
          <div>
            <Link href={`/${lang}${TABIT_COMPARISON_PATH}`}>
              {comparisonCopy[lang].compareLink}
            </Link>
            <Link href={`/${lang}/help/orders/taking-an-order-pos`}>
              {comparisonCopy[lang].orderGuide}
            </Link>
            <Link href={`/${lang}/help/tables-floors/floor-plans`}>
              {comparisonCopy[lang].tableGuide}
            </Link>
          </div>
        </section>
      )}
      <section className="shell related-section">
        <h2>{u.related}</h2>
        <div>
          {features[page]?.map(slug => (
            <Link href={`/${lang}${productPath(slug)}`} key={slug}>
              {productLabel(lang, slug)}
              <Icon name="arrow" className="directional" />
            </Link>
          ))}
          {related[page].map((key) => (
            <Link href={`/${lang}${routes[key]}`} key={key}>
              {u[key]}
              <Icon name="arrow" className="directional" />
            </Link>
          ))}
        </div>
      </section>
      <CallToAction lang={lang} offer={offer}/>
    </main>
  );
}
