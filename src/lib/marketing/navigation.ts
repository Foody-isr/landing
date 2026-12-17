import type { ComponentProps } from "react";
import type Icon from "@/components/marketing/Icon";
import type { Lang } from "@/lib/seo";
import { discovery, foodPath, serviceNames, servicePath, serviceSlugs, toolsPath, worksheetPath } from "./discovery";
import { ABOUT_PATH, FOOD_COST_PATH, SUPPLIER_VARIANCE_PATH } from "./resources";
import { moduleLabels, productNavigation, routes, ui } from "./ui";
import { calculatorLabels } from "./calculator-groups";

type IconName = ComponentProps<typeof Icon>["name"];
type Plan = typeof productNavigation[number]["plan"];
type Item = { href: string; label: string; icon?: IconName; note?: string };
type Group = { id: string; title: string; items: Item[]; plan?: Plan };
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
  const plan = (key: Plan, title: string, icon: IconName, links: Item[]): Group => {
    const product = productNavigation.find(p => p.plan === key)!;
    return { id: key, title, plan: key, items: [
      item(icon, product.href, moduleLabels[lang][key], t[product.key]),
      ...links,
      item("tag", "/pricing#plan-" + key, t.viewPlan),
      item("chat", "/contact?offer=" + key, t.demo),
    ] };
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
      plan("restaurant", text("קופה ושירות", "Caisse et service", "POS and service"), "pos", [
        item("table", "/help/tables-floors/floor-plans", text("מפת המסעדה וניהול שולחנות", "Plan de salle et tables", "Floor plan and tables")),
        item("receipt", "/help/orders/taking-an-order-pos", text("קבלת הזמנות", "Prise de commande", "Taking orders")),
        item("qr", "/help/guest/table-qr", text("הזמנה בשולחן עם קוד QR", "Commande par QR code", "QR code ordering")),
        item("card", "/help/orders/split-bills", text("פיצול חשבון", "Partage de l’addition", "Split bills")),
      ]),
      { id: "payments", title: sector.payments, items: [
        payment,
        item("pos", "/help/payments/pos-checkout", text("תשלום בקופה", "Encaissement en caisse", "Counter payments")),
        item("tablet", routes.hardware, text("הזמנה ותשלום בשולחן", "Commande et paiement à table", "Order and pay at the table"), "Verifone Victa"),
        item("globe", "/help/payments/how-payments-work", text("תשלום אונליין", "Paiement en ligne", "Online payments")),
        item("link", "/help/payments/payment-links-and-balance", text("קישורים לתשלום", "Liens de paiement", "Payment links")),
        item("receipt", "/help/payments/sumit-invoices", text("חשבוניות וקבלות", "Factures et reçus", "Invoices and receipts")),
      ] },
      plan("ordering", text("הזמנות אונליין", "Commandes en ligne", "Online ordering"), "globe", [
        item("shop", "/help/guest/online-ordering", text("איסוף עצמי ומשלוחים", "Retrait et livraison", "Pickup and delivery")),
        item("truck", "/help/delivery/zones-and-schedules", text("אזורי משלוח ושעות פעילות", "Créneaux et zones de livraison", "Delivery areas and times")),
        item("receipt", "/help/orders/preorders-and-batches", text("הזמנות מראש", "Précommandes", "Preorders")),
        item("calculator", worksheetPath("order-commission"), tools.commission),
      ]),
      plan("kitchen", text("מטבח ומלאי", "Cuisine et stocks", "Kitchen and inventory"), "kitchen", [
        item("restaurant", routes.kitchen + "#recipe-cost", text("מתכונים ופוד קוסט", "Recettes et coût matière", "Recipes and food cost")),
        item("chart", "/help/kitchen/stock-management", text("ניהול מלאי", "Gestion des stocks", "Inventory management")),
        item("truck", "/help/kitchen/suppliers-and-purchases", text("רכש וספקים", "Achats et fournisseurs", "Purchasing and suppliers")),
        item("tablet", routes.companion, t.companion, t.included),
        item("calculator", SUPPLIER_VARIANCE_PATH, tools.supplier),
      ]),
      { id: "customers", title: text("לקוחות ונאמנות", "Clients et fidélité", "Customers and loyalty"), items: [
        item("users", "/help/customers/managing-customers", text("כרטיסי לקוחות", "Fiches clients", "Customer profiles")),
        item("heart", "/help/customers/loyalty-program", text("מועדון לקוחות", "Programme de fidélité", "Loyalty program")),
        item("tag", "/help/marketing/promotions", text("מבצעים וקודי הנחה", "Promotions et codes de réduction", "Promotions and discount codes")),
        item("account", "/help/guest/tracking-and-account", text("חשבון אישי ומעקב אחר הזמנות", "Compte client et suivi de commande", "Customer account and order tracking")),
      ] },
    ],
    hardware: [
      { id: "tablets", title: text("טאבלטים", "Tablettes", "Tablets"), items: [
        item("tablet", routes.pos, sector.tablets, text("iPad ו־Android", "iPad et Android", "iPad and Android")),
        item("pos", routes.restaurants, moduleLabels[lang].restaurant, t.restaurantPlan),
      ] },
      { id: "terminals", title: text("מסופי תשלום", "Terminaux de paiement", "Payment terminals"), items: [
        item("card", routes.hardware, t.hardware),
        item("pos", "/help/payments/victa-mini", "Victa Mini"),
        item("tablet", routes.hardware + "#models", "Victa Portable"),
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
