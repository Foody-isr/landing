import type { Lang } from "../seo";
import { sharePhoto } from "./share-photos";

export type ShareCardKind = "pos" | "kitchen" | "ordering" | "calculator" | "demo" | "pricing" | "comparison" | "help" | "equipment" | "payments" | "company" | "restaurant" | "retail" | "chains" | "contact" | "document";
export type ShareCard = { lang: Lang; path: string; title: string; subtitle: string; kind: ShareCardKind; image: string; alt: string; photo?: NonNullable<ReturnType<typeof sharePhoto>> };
const DOCUMENT_STYLE = "v2";
const PHOTO_STYLE = "v3";
type Copy = Record<Lang, [string, string]>;
const copy: Record<string, Copy> = {
  "/tools/supplier-variance-calculator": { fr: ["Écarts fournisseurs.\nVérifiez vos réceptions.", "Prix, quantités et documents."], he: ["הפרשי ספקים.\nבדקו את קבלת הסחורה", "מחירים, כמויות ומסמכים"], en: ["Supplier discrepancies.\nCheck your receipts.", "Prices, quantities and documents."] },
  "/tools/food-cost-calculator": { fr: ["Calculez votre\nfood cost.", "Le coût matière de chaque portion."], he: ["מחשבון פוד קוסט\nלמסעדה שלכם", "עלות חומרי הגלם לכל מנה"], en: ["Calculate your\nfood cost.", "Ingredient cost for every portion."] },
  "/compare/tabit": { fr: ["Foody ou Tabit ?", "Comparez les fonctions et les offres."], he: ["Foody או Tabit?", "השוו יכולות ומסלולים"], en: ["Foody or Tabit?", "Compare features and plans."] },
};

function kindFor(path: string): ShareCardKind {
  if (path.startsWith("/help")) return "help";
  if (path === "/tools" || path.startsWith("/tools/")) return "calculator";
  if (path.startsWith("/demos/")) return "demo";
  if (path.startsWith("/compare/")) return "comparison";
  if (path.startsWith("/guides/")) return "document";
  if (path === "/pricing") return "pricing";
  if (path === "/contact") return "contact";
  if (path === "/about") return "company";
  if (path.includes("kitchen")) return "kitchen";
  if (path.includes("online-ordering")) return "ordering";
  if (path.includes("equipment")) return "equipment";
  if (path.includes("payments") || path.includes("verifone")) return "payments";
  if (path.includes("/pos")) return "pos";
  if (path.includes("chains")) return "chains";
  if (path.includes("retail")) return "retail";
  if (path.includes("food-beverage")) return "restaurant";
  return "document";
}

/** Builds a deterministic resource-specific image address; the public cache key is not a security hash. */
export function getShareCard(lang: Lang, path: string, pageTitle: string): ShareCard {
  const photo = sharePhoto(lang, path);
  const version = photo ? PHOTO_STYLE : DOCUMENT_STYLE;
  const title = photo?.title || copy[path]?.[lang][0] || pageTitle.replace(/\s*\|\s*Foody\s*$/i, "").trim();
  const subtitle = copy[path]?.[lang][1] || "";
  const kind = kindFor(path);
  const keyParts = [version, lang, path, title, subtitle, kind];
  if (photo) keyParts.push(photo.scene, photo.subject, photo.description);
  const content = JSON.stringify(keyParts);
  let hash = 2166136261;
  for (let index = 0; index < content.length; index++) hash = Math.imul(hash ^ content.charCodeAt(index), 16777619);
  const key = (hash >>> 0).toString(16).padStart(8, "0");
  const slug = (path || "home").split("/").filter(Boolean).map(segment => encodeURIComponent(segment)).join("--");
  const image = `/assets/sharing/${lang}/${slug}-${version}-${key}.${photo ? "jpg" : "png"}`;
  const alt = photo?.alt ?? `Foody. ${title.replace(/\s+/g, " ")}${subtitle ? ` ${subtitle}` : ""}`;
  return { lang, path, title, subtitle, kind, image, alt, photo };
}
