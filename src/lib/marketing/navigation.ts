import type { ComponentProps } from "react";
import type Icon from "@/components/marketing/Icon";
import type { Lang } from "@/lib/seo";
import { discovery, foodPath, serviceNames, servicePath, serviceSlugs, toolsPath, worksheetPath } from "./discovery";
import { ABOUT_PATH, FOOD_COST_PATH } from "./resources";
import { moduleLabels, productNavigation, routes, ui } from "./ui";
import { productLabel, productPath, type ProductSlug } from "./products";
import { calculatorLabels } from "./calculator-groups";

type IconName = ComponentProps<typeof Icon>["name"];
type Plan = typeof productNavigation[number]["plan"];
type Item = { href: string; label: string; icon?: IconName; note?: string; plan?: Plan };
type Group = { id: string; title: string; items: Item[] };
export type MenuPanel = "sectors" | "products" | "hardware" | "resources";
const serviceIcons = { "coffee-shop": "coffee", pizzeria: "pizza", "quick-service": "quick", bakery: "bread" } as const;

export const sectorLabels = {
  he: { overview: "סקירה כללית", dining: "מסעדות עם שירות לשולחן", features: "יכולות המערכת", tablets: "טאבלטים תואמים", payments: "תשלומים וסליקה" },
  fr: { overview: "Aperçu", dining: "Restaurants avec service à table", features: "Fonctionnalités", tablets: "Tablettes compatibles", payments: "Paiements" },
  en: { overview: "Overview", dining: "Full-service restaurants", features: "Features", tablets: "Compatible tablets", payments: "Payments" },
};

/** One hierarchy for desktop, touch and keyboard. Descriptive labels lead to the existing localized pages. */
export function navigation(lang: Lang): Record<MenuPanel, Group[]> {
  const t = ui[lang], d = discovery[lang], sector = sectorLabels[lang], tools = calculatorLabels[lang];
  const text = (he: string, fr: string, en: string) => ({ he, fr, en })[lang];
  const item = (icon: IconName, href: string, label: string, note?: string): Item => ({ icon, href, label, note });
  const feature = (icon: IconName, slug: ProductSlug) =>
    item(icon, productPath(slug), productLabel(lang, slug));
  const plan = (key: Plan, icon: IconName): Item => {
    const product = productNavigation.find(p => p.plan === key)!;
    return { ...item(icon, product.href, moduleLabels[lang][key], t[product.key]), plan: key };
  };
  const demo = item("chat", "/contact", t.demo);
  const payment = item("card", routes.payments, text("אפשרויות תשלום וסליקה", "Aperçu des paiements", "Payments overview"));
  const guides = item("pos", "/guides/restaurant-pos-israel", t.buyingGuide);
  return {
    sectors: [
      { id: "food", title: d.sector, items: [
        { href: foodPath, label: text("סקירה כללית", "Aperçu de la restauration", "Food & beverage overview") },
        item("restaurant", routes.restaurants, sector.dining),
        ...serviceSlugs.map(s => item(serviceIcons[s], servicePath(s), serviceNames[lang][s])),
      ] },
      { id: "chains", title: t.chains, items: [
        item("chain", routes.chains, text("ניהול רשת מסעדות", "Gestion de plusieurs restaurants", "Multi-location management")),
        item("kitchen", routes.kitchen, moduleLabels[lang].kitchen), demo,
      ] },
      { id: "retail", title: text("חנויות", "Commerces", "Retail"), items: [
        item("shop", routes.retail, text("קופה לחנות", "Caisse pour boutique", "Retail POS")),
        payment, item("printer", routes.equipment, t.equipment),
      ] },
    ],
    products: [
      { id: "payments", title: sector.payments, items: [
        payment,
        plan("restaurant", "pos"),
        item("shop", routes.retail, text("קופה לחנות", "Caisse pour commerces", "Retail POS")),
        plan("ordering", "globe"),
        feature("qr", "qr-ordering"),
        feature("link", "payment-links"),
        feature("receipt", "invoices"),
        item("tablet", routes.hardware, text("מסופי תשלום", "Terminaux de paiement", "Payment terminals"), "Verifone Victa"),
      ] },
      { id: "customers", title: text("לקוחות", "Clients", "Customers"), items: [
        feature("users", "customers"),
        feature("heart", "loyalty"),
        feature("tag", "promotions"),
      ] },
      { id: "kitchen", title: text("מטבח ומלאי", "Cuisine et stocks", "Kitchen and inventory"), items: [
        plan("kitchen", "kitchen"),
        feature("tablet", "kitchen-display"),
        feature("restaurant", "recipe-costing"),
        feature("truck", "inventory"),
        item("account", routes.companion, t.companion, t.included),
      ] },
      { id: "staff", title: text("צוות", "Personnel", "Staff"), items: [
        feature("users", "team"),
        feature("chart", "shifts"),
      ] },
    ],
    hardware: [
      { id: "tablets", title: text("טאבלטים", "Tablettes", "Tablets"), items: [
        item("tablet", routes.pos, sector.tablets, text("iPad ו־Android", "iPad et Android", "iPad and Android")),
        item("pos", routes.restaurants, moduleLabels[lang].restaurant, t.restaurantPlan),
      ] },
      { id: "terminals", title: text("מסופי תשלום", "Terminaux de paiement", "Payment terminals"), items: [
        item("card", routes.hardware, t.hardware),
        item("tablet", routes.hardware + "#models", "Victa Mini & Victa Portable"),
        payment,
      ] },
      { id: "printers", title: text("מדפסות", "Imprimantes", "Printers"), items: [
        item("printer", routes.equipment, "Epson TM-U220II"),
        item("printer", routes.equipment + "#models", "Star mC-Print3"),
      ] },
    ],
    resources: [
      { id: "calculators", title: d.tools, items: [
        item("calculator", toolsPath, d.see),
        item("restaurant", FOOD_COST_PATH, tools.dish),
        item("truck", worksheetPath("delivery-profit"), tools.delivery),
      ] },
      { id: "guides", title: text("מדריכים", "Guides pratiques", "Guides"), items: [
        guides,
        item("kitchen", "/guides/restaurant-inventory-israel", text("ניהול מלאי למסעדה", "Gérer les stocks du restaurant", "Managing restaurant inventory")),
        item("support", "/help", t.help),
      ] },
      { id: "about", title: text("על Foody", "À propos de Foody", "About Foody"), items: [
        item("users", ABOUT_PATH, text("הסיפור שלנו", "Notre histoire", "Our story")), demo,
      ] },
    ],
  };
}
