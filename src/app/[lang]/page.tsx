import { ServiceDirectory } from "@/components/marketing/Discovery";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  EquipmentLinks,
  FoundersStory,
  RestaurantPrice,
} from "@/components/marketing/RestaurantSections";
import ServiceShowcase from "@/components/marketing/ServiceShowcase";
import { CompanionTeaser } from "@/components/marketing/EcosystemSections";
import Icon from "@/components/marketing/Icon";
import {
  CallToAction,
  FaqSection,
  JsonLd,
  Providers,
  Sectors,
} from "@/components/marketing/Shared";
import { marketing } from "@/lib/marketing/content";
import { routes, ui } from "@/lib/marketing/ui";
import { getMarketingMetadata, resolveLang, SITE_URL } from "@/lib/seo";
import { publicContact } from "@/lib/marketing/resources";

/** Localized homepage metadata for the Israeli acquisition site. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  return getMarketingMetadata((await params).lang, "home");
}

/** Product-led homepage connecting business discovery, hardware and operations. */
export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = resolveLang((await params).lang);
  const { home: t } = marketing[lang];
  const u = ui[lang];
  return (
    <>
      <Navbar />
      <main id="main-content">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "Foody POS",
            alternateName: "Foody",
            description: t.description,
            url: SITE_URL,
            logo: `${SITE_URL}/assets/logo.svg`,
            email: publicContact.email,
            telephone: publicContact.phone,
            areaServed: { "@type": "Country", name: "Israel" },
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              email: publicContact.email,
              telephone: publicContact.phone,
              availableLanguage: ["Hebrew", "English", "French"],
            },
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: "Foody POS",
            alternateName: "Foody",
            url: `${SITE_URL}/`,
            inLanguage: ["he", "fr", "en"],
            publisher: { "@id": `${SITE_URL}/#organization` },
          }}
        />
        <section className="shell opening">
          <div className="opening-copy">
            <h1>
              Foody POS <span>{t.title}</span>
            </h1>
            <p>{t.description}</p>
            <div className="button-row">
              <Link
                className="button button-dark"
                href={`/${lang}${routes.restaurants}`}
                data-home-restaurant-link
              >
                {t.secondary}
                <Icon name="arrow" className="directional" />
              </Link>
              <Link
                className="text-link"
                href={`/${lang}${routes.retail}`}
                data-home-retail-link
              >
                {t.retailLink}
              </Link>
            </div>
            <RestaurantPrice lang={lang} compact />
            <a className="hero-story" href="#story">
              {t.photoLabel}
              <Icon name="arrow" className="directional" />
            </a>
          </div>
          <ServiceShowcase journey="cafe" lang={lang} priority />
        </section>
        <FoundersStory lang={lang} />
        <section className="home-products section-space" id="cloud">
          <div className="shell">
            <div className="section-heading split-heading">
              <h2>{t.platformTitle}</h2>
              <p>{t.platformText}</p>
            </div>
            <div className="feature-columns">
              {(["pos", "ordering", "kitchen"] as const).map((key, i) => (
                <div key={key}>
                  <Icon name={(["pos", "globe", "chart"] as const)[i]} />
                  <h3>{t.featureTitles[i]}</h3>
                  <p>{t.featureTexts[i]}</p>
                  <Link className="text-link" href={`/${lang}${routes[key]}`}>
                    {u[key]}
                    <Icon name="arrow" className="directional" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="shell cost-preview" aria-labelledby="cost-title">
          <div>
            <span>{t.management}</span>
            <h2 id="cost-title">{t.dishCost}</h2>
            <p>{t.costText}</p>
            <div className="button-row">
              <Link
                className="button button-dark"
                href={`/${lang}/tools/food-cost-calculator`}
              >
                {t.calculate}
              </Link>
              <Link className="text-link" href={`/${lang}${routes.kitchen}`}>
                {u.kitchen}
                <Icon name="arrow" className="directional" />
              </Link>
            </div>
          </div>
          <ServiceShowcase journey="management" lang={lang} />
        </section>
        <Sectors lang={lang} />
        <ServiceDirectory lang={lang} variant="home" />
        <CompanionTeaser lang={lang} />
        <EquipmentLinks lang={lang} />
        <section className="payments-section section-space">
          <div className="shell">
            <div className="split-heading">
              <h2>{t.paymentsTitle}</h2>
              <div>
                <p>{t.paymentsText}</p>
                <Link className="button button-dark" href={`/${lang}/contact`}>
                  {t.paymentsCta}
                </Link>
              </div>
            </div>
            <Providers lang={lang} />
          </div>
        </section>
        <FaqSection lang={lang} items={t.faq} />
        <CallToAction lang={lang} showPricing />
      </main>
      <Footer />
    </>
  );
}
