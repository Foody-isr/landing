import Link from "next/link";
import { CounterEquipment, DayAtWork, HospitalityHero, HospitalityPlans } from "@/components/marketing/Hospitality";
import { hospitality } from "@/lib/marketing/hospitality";
import { moduleChoice } from "@/lib/marketing/pricing";
import { CallToAction, FaqSection } from "@/components/marketing/Shared";
import { SectorNavigation, ServiceDirectory } from "@/components/marketing/Discovery";
import { foodPath } from "@/lib/marketing/discovery";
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
    choice = moduleChoice[lang],
    root = "/" + lang;
  return (
    <main id="main-content">
      <SectorNavigation lang={lang} />
      <HospitalityHero lang={lang} />
      <ServiceDirectory lang={lang} variant="hub" />
      <DayAtWork lang={lang} />
      <CounterEquipment lang={lang} />
      <HospitalityPlans lang={lang} />
      <FaqSection lang={lang} currentHref={foodPath}
        items={[{ q: choice.q, a: choice.a }, ...hospitality[lang].questions]} />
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
