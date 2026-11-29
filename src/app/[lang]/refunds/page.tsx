import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getContentMetadata, resolveLang, SUPPORTED_LANGS } from "@/lib/seo";
import { policy, POLICY_VERSION } from "./policy";

type PageProps = { params: Promise<{ lang: string }> };
const supportEmail = "support@foody-pos.co.il";

/** Provides localized search metadata and links to the other language versions. */
export async function generateMetadata({ params }: PageProps) {
  const lang = resolveLang((await params).lang);
  const copy = policy[lang];
  return getContentMetadata(lang, "/refunds", copy.title, copy.description, SUPPORTED_LANGS);
}

/** Presents the business cancellation policy with a contact route available outside the account. */
export default async function RefundsPage({ params }: PageProps) {
  const lang = resolveLang((await params).lang);
  const copy = policy[lang];
  return <>
    <Navbar />
    <main id="main-content" className="legal-page">
      <article className="legal-inner">
        <h1>{copy.title}</h1>
        <p className="legal-updated">{copy.versionLabel} <bdi>{POLICY_VERSION}</bdi></p>
        <p>{copy.applicability}</p>
        <p>{copy.existing} <Link href={`/${lang}/terms`}>{copy.terms}</Link></p>
        <p><a href="#request">{copy.contact}</a></p>
        {copy.sections.map(section => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>{section.title}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <section aria-labelledby="request">
          <h2 id="request">{copy.contact}</h2>
          <p>{copy.instructions}</p>
          <p><a href={`mailto:${supportEmail}`}><bdi>{supportEmail}</bdi></a></p>
          <p>{copy.confidentiality}</p>
        </section>
      </article>
    </main>
    <Footer />
  </>;
}
