import Image from "next/image";
import Link from "next/link";
import { FOOD_COST_PATH } from "@/lib/marketing/resources";
import { ui } from "@/lib/marketing/ui";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CallToAction } from "@/components/marketing/Shared";
import { ToolLinks, ServiceDirectory } from "@/components/marketing/Discovery";
import { toolsPath } from "@/lib/marketing/discovery";
import { toolsUI } from "@/lib/marketing/tool-copy";
import { getContentMetadata, resolveLang, SUPPORTED_LANGS } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
/** Search metadata for the localized directory of free calculators. */
export async function generateMetadata({ params }: Props) {
  const lang = resolveLang((await params).lang),
    t = toolsUI[lang];
  return getContentMetadata(
    lang,
    toolsPath,
    t.title,
    t.description,
    SUPPORTED_LANGS,
  );
}
/** Browse all six restaurant calculators, without a login. */
export default async function Tools({ params }: Props) {
  const lang = resolveLang((await params).lang),
    t = toolsUI[lang];
  return (
    <>
      <Navbar />
      <main id="main-content">
        <header className="shell tool-feature">
          <div>
            <h1>{t.title}</h1>
            <p>{t.description}</p>
            <Link
              className="button button-dark"
              href={`/${lang}${FOOD_COST_PATH}`}
            >
              {ui[lang].foodCostCalculator}
            </Link>
          </div>
          <Image
            src="/assets/marketing/cuisine-service.webp"
            width={1536}
            height={1024}
            alt=""
            priority
            sizes="(max-width: 800px) 94vw, 48vw"
          />
        </header>
        <ToolLinks lang={lang} />
        <ServiceDirectory lang={lang} />
        <CallToAction lang={lang} showPricing />
      </main>
      <Footer />
    </>
  );
}
