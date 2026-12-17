import { productPath, productSlugs } from "@/lib/marketing/products";
import { discoveryPaths, servicePath } from "@/lib/marketing/discovery";
import type { MetadataRoute } from "next";
import { getAllArticlePaths, getTopics } from "@/lib/help/content";
import { ABOUT_PATH, FOOD_COST_PATH, PRODUCT_DEMOS_PATH, SUPPLIER_VARIANCE_PATH } from "@/lib/marketing/resources";
import { TABIT_COMPARISON_PATH } from "@/lib/marketing/comparison";
import { BUYING_GUIDE_PATH } from "@/lib/marketing/acquisition";
import { INVENTORY_GUIDE_PATH } from "@/lib/marketing/inventory-guide";
import {
  getMarketingPath,
  languageAlternates,
  MarketingPage,
  SITE_URL,
  SUPPORTED_LANGS,
} from "@/lib/seo";

const PAGES: MarketingPage[] = [
  "home",
  "pricing",
  "contact",
  "food",
  "restaurants",
  "chains",
  "retail",
  "pos",
  "kitchen",
  "ordering",
  "payments",
  "hardware",
  "equipment",
  "companion",
];

// Update only after a meaningful content change; never use build time as freshness.
const CONTENT_MODIFIED: Partial<Record<MarketingPage, string>> = {
  home: "2026-12-16",
  food: "2026-12-14",
  pricing: "2026-12-16",
  pos: "2026-12-16",
  kitchen: "2026-12-16",
  restaurants: "2026-12-16",
  retail: "2026-12-15",
  ordering: "2026-12-16",
  hardware: "2026-12-15",
  equipment: "2026-12-15",
};

/** Lists acquisition routes and existing help content without fictitious update dates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.flatMap((page) =>
    SUPPORTED_LANGS.map((lang) => ({
      url: `${SITE_URL}/${lang}${getMarketingPath(page)}`,
      lastModified: CONTENT_MODIFIED[page],
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.8,
      alternates: { languages: languageAlternates(getMarketingPath(page)) },
    })),
  );
  const help = SUPPORTED_LANGS.flatMap((lang) => [
    { url: `${SITE_URL}/${lang}/help`, priority: 0.6 },
    ...getTopics(lang).map((topic) => ({
      url: `${SITE_URL}/${lang}/help/${topic.slug}`,
      priority: 0.5,
    })),
    ...getAllArticlePaths(lang).map(({ topic, slug }) => ({
      url: `${SITE_URL}/${lang}/help/${topic}/${slug}`,
      priority: 0.5,
    })),
  ]);
  const comparisons = SUPPORTED_LANGS.map((lang) => ({
    url: `${SITE_URL}/${lang}${TABIT_COMPARISON_PATH}`,
    lastModified: "2026-12-14",
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: { languages: languageAlternates(TABIT_COMPARISON_PATH) },
  }));
  const guides = [BUYING_GUIDE_PATH, INVENTORY_GUIDE_PATH].flatMap(path => SUPPORTED_LANGS.map(lang => ({ url: `${SITE_URL}/${lang}${path}`, lastModified: path === BUYING_GUIDE_PATH ? "2026-12-14" : undefined, priority: 0.7, alternates: { languages: languageAlternates(path) } })));
  const products = productSlugs.map(productPath);
  const resources = [...products, ...discoveryPaths, ABOUT_PATH, FOOD_COST_PATH, SUPPLIER_VARIANCE_PATH, PRODUCT_DEMOS_PATH].flatMap(path =>
    SUPPORTED_LANGS.map(lang => ({
      url: `${SITE_URL}/${lang}${path}`,
      lastModified: products.includes(path) ? "2026-12-17"
        : path === PRODUCT_DEMOS_PATH ? undefined
        : path === FOOD_COST_PATH || path === servicePath("coffee-shop") ? "2026-12-16"
        : path === ABOUT_PATH ? "2026-12-15" : "2026-12-14",
      priority: 0.7,
      alternates: { languages: languageAlternates(path) },
    })),
  );
  return [...pages, ...comparisons, ...guides, ...resources, ...help];
}
