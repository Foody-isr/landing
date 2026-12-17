import type { Lang } from "@/lib/seo";

const labels = {
  "qr-ordering": ["הזמנה בשולחן עם קוד QR", "Commande à table par QR code", "QR code ordering"],
  "payment-links": ["קישורי תשלום", "Liens de paiement", "Payment links"],
  invoices: ["חשבוניות וקבלות", "Factures et reçus", "Invoices and receipts"],
  customers: ["ניהול לקוחות", "Fichier clients", "Customer directory"],
  loyalty: ["מועדון לקוחות", "Programme de fidélité", "Loyalty program"],
  promotions: ["מבצעים וקודי הנחה", "Promotions et codes de réduction", "Promotions and discount codes"],
  "kitchen-display": ["מסך מטבח KDS", "Écran cuisine KDS", "Kitchen display system"],
  "recipe-costing": ["מתכונים ופוד קוסט", "Recettes et coût matière", "Recipes and food cost"],
  inventory: ["מלאי ורכש", "Stocks et achats", "Inventory and purchasing"],
  team: ["ניהול עובדים והרשאות", "Équipe et droits d’accès", "Team and permissions"],
  shifts: ["דוחות משמרת", "Rapports de service", "Shift reports"],
} as const;

export type ProductSlug = keyof typeof labels;
export const productSlugs = Object.keys(labels) as ProductSlug[];

/** Stable localized labels for the product menu and related solutions. */
export function productLabel(lang: Lang, slug: ProductSlug) {
  return labels[slug][{ he: 0, fr: 1, en: 2 }[lang]];
}

/** Each product has one path across the three locales, independent of help URLs. */
export function productPath(slug: ProductSlug) {
  return "/solutions/" + slug;
}

/** Narrow dynamic URL segments before reading commercial content. */
export function isProductSlug(value: string): value is ProductSlug {
  return Object.hasOwn(labels, value);
}
