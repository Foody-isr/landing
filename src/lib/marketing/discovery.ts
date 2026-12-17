import type { Lang } from "@/lib/seo";

export const foodPath = "/sectors/food-beverage";
export const toolsPath = "/tools";
export const serviceSlugs = [
  "coffee-shop",
  "pizzeria",
  "quick-service",
  "bakery",
] as const;
export const worksheetSlugs = [
  "dish-margin",
  "delivery-profit",
  "order-commission",
  "pos-cost",
] as const;
export type Service = (typeof serviceSlugs)[number];
export type Worksheet = (typeof worksheetSlugs)[number];

export const serviceNames: Record<Lang, Record<Service, string>> = {
  he: {
    "coffee-shop": "בתי קפה",
    pizzeria: "פיצריות",
    "quick-service": "מזון מהיר",
    bakery: "מאפיות",
  },
  fr: {
    "coffee-shop": "Cafés",
    pizzeria: "Pizzerias",
    "quick-service": "Restauration rapide",
    bakery: "Boulangeries",
  },
  en: {
    "coffee-shop": "Coffee shops",
    pizzeria: "Pizzerias",
    "quick-service": "Quick service",
    bakery: "Bakeries",
  },
};

export const discovery = {
  he: {
    sector: "מסעדות ובתי קפה",
    types: "סוגי עסקים",
    tools: "מחשבונים חינם",
    choose: "איזו קופה מתאימה לעסק שלכם?",
    all: "לכל סוגי העסקים",
    guide: "איך בוחרים קופה למסעדה?",
    see: "לכל המחשבונים",
    support: "למדריך",
  },
  fr: {
    sector: "Restauration",
    types: "Par métier",
    tools: "Calculateurs gratuits",
    choose: "Quelle caisse pour votre activité ?",
    all: "Tous les métiers",
    guide: "Comment choisir sa caisse ?",
    see: "Tous les calculateurs",
    support: "Voir le guide",
  },
  en: {
    sector: "Food & beverage",
    types: "Business types",
    tools: "Free calculators",
    choose: "Which POS suits your business?",
    all: "All business types",
    guide: "How to choose a restaurant POS",
    see: "All calculators",
    support: "Read the guide",
  },
};

/** Locale-independent public URL for each type of food service. */
export function servicePath(key: Service) {
  return `${foodPath}/${key}`;
}
/** Locale-independent URL for a free restaurant calculator. */
export function worksheetPath(key: Worksheet) {
  return `${toolsPath}/${key}-calculator`;
}
export const discoveryPaths = [
  toolsPath,
  ...serviceSlugs.map(servicePath),
  ...worksheetSlugs.map(worksheetPath),
];

export const foodDescriptions = {
  he: "פתרונות לניהול מסעדות, בתי קפה, פיצריות ומאפיות בישראל. השוו בין קופה, הזמנות אונליין וניהול מטבח, בדקו איזה ציוד צריך ומה כלול במחיר לכל סניף.",
  fr: "Comparez les solutions Foody pour restaurants, cafés, pizzerias et boulangeries en Israël. Caisse, commandes en ligne, écran cuisine, matériel et tarifs par établissement.",
  en: "Explore Foody for restaurants, cafés, pizzerias and bakeries in Israel. Compare POS, online orders, kitchen displays, equipment and monthly pricing per location.",
};
