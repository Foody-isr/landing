import { foodDescriptions, discoveryPaths } from "./marketing/discovery";
import type { Metadata } from "next";
import { marketing, type SolutionKey } from "./marketing/content";
import { getSolution } from "./marketing/solutions";
import { routes } from "./marketing/ui";
import social from "./marketing/social.json";
import { getShareCard } from "./marketing/share-cards";

export type Lang = "en" | "fr" | "he";
export type MarketingPage =
  | "home"
  | "pricing"
  | "contact"
  | "food"
  | SolutionKey;
export const SUPPORTED_LANGS: Lang[] = ["he", "en", "fr"];
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://foody-pos.co.il"
).replace(/\/$/, "");
const PATHS: Record<MarketingPage, string> = {
  home: "",
  pricing: "/pricing",
  contact: "/contact",
  food: "/sectors/food-beverage",
  ...routes,
};
const TITLES = {
  he: {
    home: social.he.title,
    pricing: "מחיר קופה למסעדה בישראל | מסלולי Foody POS",
    contact: "תיאום הדגמה והצעת מחיר לקופה וסליקה | Foody",
    food: "פתרונות למסעדות, בתי קפה ורשתות בישראל | Foody",
  },
  fr: {
    home: social.fr.title,
    pricing: "Prix d’une caisse restaurant en Israël | Foody POS",
    contact: "Démo et devis caisse et slika en Israël | Foody",
    food: "Solutions pour restaurants et cafés en Israël | Foody",
  },
  en: {
    home: social.en.title,
    pricing: "Restaurant POS Pricing in Israel | Foody POS",
    contact: "Book a POS & Payments Demo in Israel | Foody",
    food: "Restaurant & Café Solutions in Israel | Foody",
  },
};

/** Keep link previews separate from search snippets and language alternates. */
function sharing(lang: Lang, path: string, title: string, description: string, imageTitle = title) {
  const card = getShareCard(lang, path, imageTitle);
  return {
    title: card.photo?.title ?? title,
    description: card.photo?.description ?? description,
    images: [{
      url: card.image,
      width: 1200,
      height: 630,
      type: card.photo ? "image/jpeg" : "image/png",
      alt: card.alt,
    }],
  };
}

/** Resolves a supported language, using Hebrew as the acquisition default. */
export function resolveLang(value: string): Lang {
  return SUPPORTED_LANGS.includes(value as Lang) ? (value as Lang) : "he";
}

/** Returns canonicals and hreflang links for the same resource in each language. */
export function languageAlternates(pathname: string) {
  return {
    "he-IL": `${SITE_URL}/he${pathname}`,
    "en-IL": `${SITE_URL}/en${pathname}`,
    "fr-IL": `${SITE_URL}/fr${pathname}`,
    "x-default": `${SITE_URL}/he${pathname}`,
  };
}

/** Generates search and social metadata from the actual localized page content. */
export function getMarketingMetadata(
  langValue: string,
  page: MarketingPage,
): Metadata {
  const lang = resolveLang(langValue);
  const path = PATHS[page];
  let title: string;
  let description: string;
  if (
    page === "home" ||
    page === "food" ||
    page === "pricing" ||
    page === "contact"
  ) {
    title = TITLES[lang][page];
    description =
      page === "pricing" || page === "contact"
        ? marketing[lang][page].description
        : page === "food" ? foodDescriptions[lang] : social[lang].description;
  } else {
    const content = getSolution(lang, page);
    title = `${content.title} | ${page === "restaurants" ? "Foody POS" : "Foody"}`;
    description = content.description;
  }
  const canonical = `${SITE_URL}/${lang}${path}`;
  const preview = sharing(lang, path, title, description);
  return {
    title,
    description,
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      ...preview,
      siteName: "Foody POS",
      type: "website",
      url: canonical,
      locale: `${lang}_IL`,
      alternateLocale: SUPPORTED_LANGS.filter((l) => l !== lang).map(
        (l) => `${l}_IL`,
      ),
    },
    twitter: {
      card: "summary_large_image",
      ...preview,
    },
    robots: { index: true, follow: true },
  };
}

/** Returns the locale-independent route of a marketing page. */
export function getMarketingPath(page: MarketingPage): string {
  return PATHS[page];
}

/** Metadata for supporting content with a self-canonical and no fabricated translations. */
export function getContentMetadata(
  lang: Lang,
  path: string,
  title: string,
  description: string,
  translatedLanguages: Lang[] = [lang],
): Metadata {
  const canonical = `${SITE_URL}/${lang}${path}`;
  const brandedTitle = `${title} | ${discoveryPaths.includes(path) ? "Foody POS" : "Foody"}`;
  const preview = sharing(lang, path, brandedTitle, description, title);
  return {
    title: brandedTitle,
    description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(translatedLanguages.map((l) => [`${l}-IL`, `${SITE_URL}/${l}${path}`])),
        ...(translatedLanguages.includes("he") ? { "x-default": `${SITE_URL}/he${path}` } : {}),
      },
    },
    openGraph: {
      ...preview,
      siteName: "Foody POS",
      url: canonical,
      type: "website",
      locale: `${lang}_IL`,
    },
    twitter: {
      card: "summary_large_image",
      ...preview,
    },
  };
}
