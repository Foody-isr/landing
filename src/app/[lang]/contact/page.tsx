import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/marketing/ContactForm";
import Icon from "@/components/marketing/Icon";
import { marketing } from "@/lib/marketing/content";
import { companyCopy } from "@/lib/marketing/company";
import { publicContact } from "@/lib/marketing/resources";
import { resolveLang } from "@/lib/seo";

/** Lead acquisition page for restaurant, chain and retail enquiries. */
export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = resolveLang((await params).lang);
  const t = marketing[lang].contact;
  return (
    <>
      <Navbar />
      <main className="shell contact-layout" id="main-content">
        <div className="contact-intro">
          <h1>{t.title}</h1>
          <p>{t.description}</p>
          <ul className="check-list">
            {t.steps.map((step) => (
              <li key={step}>
                <Icon name="check" />
                {step}
              </li>
            ))}
          </ul>
        </div>
        <ContactForm lang={lang} copy={t} />
        <div className="contact-details">
          <Image
            src="/assets/marketing/cafe-israel.webp"
            alt=""
            width={1536}
            height={1024}
            sizes="(max-width:800px) 92vw, 42vw"
          />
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
