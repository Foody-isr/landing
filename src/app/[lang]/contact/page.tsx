import offerGrid from "@/lib/marketing/offer-grid.json";
import { publicCatalogue } from "@/lib/marketing/public-catalogue";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/marketing/ContactForm";

import { marketing } from "@/lib/marketing/content";
import { companyCopy } from "@/lib/marketing/company";
import { publicContact } from "@/lib/marketing/resources";
import { resolveLang } from "@/lib/seo";

/** Lead acquisition page for restaurant, chain and retail enquiries. */
export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ offer?: string | string[] }>;
}) {
  const lang = resolveLang((await params).lang);
  const t = marketing[lang].contact;
  const request = (await searchParams).offer;
  // Contact remains available when the catalogue is briefly unavailable.
  const catalogue = await publicCatalogue().catch(() => null);
  const offers = [
    ...Object.entries(offerGrid.plans).map(([id, p]) => ({
      id,
      name: p.name[lang],
    })),
    ...(catalogue?.plans ?? offerGrid.bundles)
      .filter((p) => p.published)
      .map((p) => ({ id: p.id, name: p.name[lang] })),
    {
      id: "retail",
      name: { he: "קופה לחנות", fr: "Caisse boutique", en: "Retail POS" }[lang],
    },
  ];
  const selected = offers.find((x) => x.id === request)?.id ?? "";
  return (
    <>
      <Navbar selectedOffer={selected} />
      <main className="shell contact-layout" id="main-content">
        <div className="contact-intro">
          <h1>{t.title}</h1>
          <p>{t.description}</p>
        </div>
        <ContactForm lang={lang} selected={selected} offers={offers} copy={t} />
        <div className="contact-details">
          <div className="contact-official-details">
            <h2>{companyCopy[lang].phone}</h2>
            <a href={`tel:${publicContact.phone}`} dir="ltr">
              {publicContact.displayPhone}
            </a>
            <h2>{companyCopy[lang].hoursTitle}</h2>
            <p>{companyCopy[lang].hours}</p>
            <p className="fine-print">{companyCopy[lang].hoursNote}</p>
          </div>
          <div className="contact-email">
            <span>{t.emailLink}</span>
            <a href="mailto:mickael@foody-pos.co.il">mickael@foody-pos.co.il</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
