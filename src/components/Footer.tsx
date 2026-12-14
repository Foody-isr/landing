"use client";
import { discovery, foodPath, toolsPath } from "@/lib/marketing/discovery";
import { GA4_MEASUREMENT_ID } from "@/lib/marketing/analytics-config";
import { isGoogleMeasurementId } from "@/lib/marketing/google-analytics";
import FoodyLogo from "./brand/FoodyLogo";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { routes, ui } from "@/lib/marketing/ui";
import { ABOUT_PATH, FOOD_COST_PATH, PRODUCT_DEMOS_PATH, SUPPLIER_VARIANCE_PATH } from "@/lib/marketing/resources";
import ProductLinks from "./marketing/ProductLinks";

/** Localized footer linking each offering to its own acquisition page. */
export default function Footer() {
  const { lang, localePath } = useI18n();
  const t = ui[lang];
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href={localePath("/")} className="brand-lockup" dir="ltr" aria-label="Foody">
              <FoodyLogo variant="symbol" monochrome width={30} className="brand-symbol" decorative />
              <FoodyLogo width={67.5} className="brand-wordmark" decorative />
            </Link>
            <p>{t.footer}</p>
            <span className="footer-partner">{t.partner}</span>
          </div>
          <div>
            <h2>{t.products}</h2>
            <ProductLinks lang={lang} />
          </div>
          <div>
            <h2>{t.businesses}</h2>
            {(["restaurants", "chains", "retail"] as const).map((key) => (
              <Link key={key} href={localePath(routes[key])}>
                {t[key]}
              </Link>
            ))}
            <Link href={localePath(foodPath)}>{discovery[lang].all}</Link>
            <h2 className="nav-group-spaced">{t.hardwarePayments}</h2>
            {(["hardware", "equipment", "payments"] as const).map((key) => (
              <Link key={key} href={localePath(routes[key])}>
                {t[key]}
              </Link>
            ))}
          </div>
          <div>
            <h2>{t.resources}</h2>
            <Link href={localePath("/pricing")}>{t.pricing}</Link>
            <Link href={localePath("/contact")}>{t.contact}</Link>
            <Link href={localePath("/help")}>{t.help}</Link>
            <Link href={localePath("/guides/restaurant-pos-israel")}>{t.buyingGuide}</Link>
            <Link href={localePath(toolsPath)}>{discovery[lang].tools}</Link>
            <Link href={localePath(FOOD_COST_PATH)}>{t.foodCostCalculator}</Link>
            <Link href={localePath(SUPPLIER_VARIANCE_PATH)}>{t.supplierVarianceCalculator}</Link>
            <Link href={localePath(PRODUCT_DEMOS_PATH)}>{t.productDemos}</Link>
            <Link href={localePath(ABOUT_PATH)}>{t.about}</Link>
            <a href="https://admin.foody-pos.co.il">{t.login}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Foody. {t.allRights}
          </span>
          <span>{t.country}</span>
          <div>
            <Link href={localePath("/privacy")}>{t.privacy}</Link>
            <Link href={localePath("/terms")}>{t.terms}</Link>
            {isGoogleMeasurementId(GA4_MEASUREMENT_ID) && <button type="button" className="footer-preferences" onClick={() => window.dispatchEvent(new Event("foody:analytics-preferences"))}>{t.analyticsPreferences}</button>}
          </div>
        </div>
      </div>
    </footer>
  );
}
