import Link from "next/link";
import { CallToAction } from "@/components/marketing/Shared";
import { SectorNavigation, ServiceDirectory } from "@/components/marketing/Discovery";
import { discovery, foodDescriptions } from "@/lib/marketing/discovery";
import { routes, ui } from "@/lib/marketing/ui";
import { BUYING_GUIDE_PATH } from "@/lib/marketing/acquisition";
import { PRODUCT_DEMOS_PATH } from "@/lib/marketing/resources";
import { resolveLang } from "@/lib/seo";

/** Entry point for service-specific choices and the restaurant buying guide. */
export default async function FoodPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = resolveLang((await params).lang),
    t = ui[lang],
    root = "/" + lang;
  return (
    <main id="main-content">
      <SectorNavigation lang={lang} />
      <header className="shell resource-heading">
        <h1>{discovery[lang].choose}</h1>
        <p>{foodDescriptions[lang]}</p>
      </header>
      <ServiceDirectory lang={lang} variant="hub" />
      <section className="shell related-section">
        <h2>{t.resources}</h2>
        <div>
          <Link href={root + BUYING_GUIDE_PATH}>{t.buyingGuide}</Link>
          <Link href={root + routes.equipment}>{t.equipment}</Link>
          <Link href={root + PRODUCT_DEMOS_PATH}>{t.productDemos}</Link>
          <Link href={root + "/pricing"}>{t.pricing}</Link>
        </div>
      </section>
      <CallToAction lang={lang} />
    </main>
  );
}
