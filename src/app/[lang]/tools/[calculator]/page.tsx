import { CalculatorModes, ToolLinks } from "@/components/marketing/Discovery";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CallToAction, JsonLd } from "@/components/marketing/Shared";
import WorksheetForm from "@/components/marketing/WorksheetForm";
import {
  discovery,
  toolsPath,
  worksheetPath,
  worksheetSlugs,
} from "@/lib/marketing/discovery";
import { toolCopy, toolsUI } from "@/lib/marketing/tool-copy";
import {
  getContentMetadata,
  resolveLang,
  SITE_URL,
  SUPPORTED_LANGS,
} from "@/lib/seo";
import "../../discovery.css";

type Props = { params: Promise<{ lang: string; calculator: string }> };
export const dynamicParams = false;
/** Include only complete, supported calculators in the build. */
export function generateStaticParams() {
  return worksheetSlugs.map((key) => ({ calculator: key + "-calculator" }));
}
async function resolve({ params }: Props) {
  const value = await params,
    lang = resolveLang(value.lang);
  const key = worksheetSlugs.find(
    (item) => item + "-calculator" === value.calculator,
  );
  if (!key) notFound();
  return { lang, key, path: worksheetPath(key), copy: toolCopy[lang][key] };
}
/** Localized search snippets for the individual worksheets. */
export async function generateMetadata(props: Props) {
  const { lang, path, copy } = await resolve(props);
  return getContentMetadata(
    lang,
    path,
    copy.title,
    copy.description,
    SUPPORTED_LANGS,
  );
}
/** The example, scope and formula are accessible before hydration. */
export default async function Calculator(props: Props) {
  const { lang, key, path, copy } = await resolve(props),
    t = toolsUI[lang];
  return (
    <>
      <Navbar />
      <main id="main-content">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: copy.title,
            description: copy.description,
            url: SITE_URL + "/" + lang + path,
            inLanguage: lang,
            operatingSystem: "Web browser",
            applicationCategory: "BusinessApplication",
            isAccessibleForFree: true,
            publisher: { "@id": SITE_URL + "/#organization" },
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              ["Foody POS", ""],
              [discovery[lang].tools, toolsPath],
              [copy.title, path],
            ].map(([name, href], i) => ({
              "@type": "ListItem",
              name,
              position: i + 1,
              item: SITE_URL + "/" + lang + href,
            })),
          }}
        />
        <header className="shell resource-heading">
          <Link className="breadcrumb" href={`/${lang}${toolsPath}`}>
            {discovery[lang].tools}
          </Link>
          <h1>{copy.title}</h1>
          <CalculatorModes lang={lang} current={path} />
          <p>{copy.description}</p>
          <p className="fine-print">{t.notice}</p>
        </header>
        <div className="shell">
          <WorksheetForm
            key={key}
            tool={key}
            lang={lang}
            labels={copy.outputs}
          />
        </div>
        <article className="shell calculator-explanation">
          <section>
            <h2>{t.formula}</h2>
            <p>
              {copy.how}
              {(key === "delivery-profit" || key === "order-commission") &&
                " " + t.rounding}
            </p>
          </section>
          <section>
            <h2>{t.example}</h2>
            <p>{copy.example}</p>
          </section>
          <section>
            <h2>{t.note}</h2>
            <p>{copy.note}</p>
            <Link
              className="text-link"
              href={`/${lang}/guides/restaurant-pos-israel`}
            >
              {discovery[lang].guide}
            </Link>
          </section>
        </article>
        <ToolLinks lang={lang} current={path} />
        <CallToAction lang={lang} showPricing />
      </main>
      <Footer />
    </>
  );
}
