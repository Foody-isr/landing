import { loadLocalTypeScript } from "./load-local-typescript.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { readCorpus } from "../src/lib/help/corpus.mjs";
import { marketingHelpReferences } from "./marketing-help-links.mjs";

import sharp from "sharp";
const { getShareCard } = loadLocalTypeScript("src/lib/marketing/share-cards.ts");
const social = JSON.parse(await readFile(
  new URL("../src/lib/marketing/social.json", import.meta.url), "utf8",
));

// Read-only smoke checks against a running Next server; never submit leads or payments.
const base = process.env.MARKETING_BASE_URL || "http://localhost:3001";
const pricingCatalogue = process.env.MARKETING_CATALOGUE_URL
  ? await fetch(process.env.MARKETING_CATALOGUE_URL).then(response => { assert.equal(response.status, 200); return response.json(); }) : null;
const canonicalBase = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://foody-pos.co.il"
).replace(/\/$/, "");
const { discoveryPaths, foodPath, toolsPath, serviceSlugs, servicePath, worksheetSlugs, worksheetPath } = loadLocalTypeScript("src/lib/marketing/discovery.ts");
const { productSlugs, productPath } = loadLocalTypeScript("src/lib/marketing/products.ts");
const { productPages } = loadLocalTypeScript("src/lib/marketing/product-pages.ts");
const commercialPaths = productSlugs.map(productPath);
const paths = [
  ...commercialPaths,
  ...discoveryPaths,
  "",
  "/pricing",
  "/contact",
  "/sectors/food-beverage",
  "/sectors/food-beverage/restaurants",
  "/sectors/chains",
  "/sectors/retail",
  "/solutions/pos",
  "/solutions/kitchen",
  "/solutions/online-ordering",
  "/solutions/payments",
  "/solutions/verifone",
  "/solutions/equipment",
  "/solutions/kitchen-companion",
  "/compare/tabit",
  "/guides/restaurant-pos-israel",
  "/guides/restaurant-inventory-israel",
  "/tools/food-cost-calculator",
  "/tools/supplier-variance-calculator",
  "/demos/kitchen",
  "/about",
];
let checked = 0;
const publishedHelp = readCorpus();
const helpReferences = new Map();

function checkMetaPixel(response, html, url) {
  const csp = response.headers.get("content-security-policy") || "";
  const directives = Object.fromEntries(csp.split(";").map((directive) => {
    const [name, ...sources] = directive.trim().split(/\s+/);
    return [name, sources];
  }));
  assert.ok(
    directives["script-src"]?.includes("https://connect.facebook.net"),
    `Meta script allowed by CSP: ${url}`,
  );
  for (const origin of ["https://connect.facebook.net", "https://www.facebook.com"]) {
    assert.ok(
      directives["connect-src"]?.includes(origin),
      `Meta connection allowed by CSP: ${origin} on ${url}`,
    );
  }
  assert.match(
    html,
    /<noscript><img[^>]+src="https:\/\/www\.facebook\.com\/tr\?id=1059276727609296&amp;ev=PageView&amp;noscript=1"[^>]*\/><\/noscript>/,
    `Meta no-JavaScript fallback: ${url}`,
  );
}

const storyPlaces = {
  he: ["צרפת", "ספרד", "בלגיה", "אירופה", "ישראל"],
  fr: ["France", "Espagne", "Belgique", "Europe", "Israël"],
  en: ["France", "Spain", "Belgium", "Europe", "Israel"],
};

// The same branded navigation must be available before hydration on every page.
function checkNavigation(html, lang, url) {
  const headers = [...html.matchAll(/<header class="site-header no-print">([\s\S]*?)<\/header>/g)];
  assert.equal(headers.length, 1, `Single shared header: ${url}`);
  const header = headers[0][1];
  const logo = header.match(/<a class="nav-brand"[\s\S]*?<\/a>/)?.[0];
  assert.ok(logo?.includes(`href="/${lang}"`) && logo.includes('aria-label="Foody"'), `Foody home link: ${url}`);
  assert.match(logo, /<a [^>]*><span dir="ltr">/, `Left-to-right artwork: ${url}`);
  const marks = logo.match(/<svg\b[\s\S]*?<\/svg>/g) ?? [];
  assert.equal(marks.length, 2, `Symbol and wordmark: ${url}`);
  assert.match(marks[0], /viewBox="0 0 100 100"[^>]*width="22"/, `Navigation symbol: ${url}`);
  assert.match(marks[1], /viewBox="0 0 348 128"[^>]*width="60"/, `Navigation wordmark: ${url}`);
  for (const mark of marks) {
    assert.match(mark, /aria-hidden="true"/, `Decorative artwork inside named home link: ${url}`);
    assert.match(mark, /fill="currentColor"/, `Monochrome artwork: ${url}`);
  }
  assert.doesNotMatch(logo, /fill="#/i, `No hardcoded logo colors: ${url}`);
  for (const target of ["pricing", "help"]) {
    assert.ok(header.includes(`href="/${lang}/${target}"`), `Localized ${target} link: ${url}`);
  }
  assert.ok(header.includes('class="nav-languages"') && header.includes('aria-controls="foody-navigation"'), `Language and mobile navigation: ${url}`);
  for (const section of ["sectors", "products", "hardware", "resources"]) {
    assert.ok(header.includes(`aria-controls="nav-panel-${section}"`), url);
    assert.ok(header.includes(`id="nav-panel-${section}"`), url);
  }
  assert.ok(header.includes(`href="/${lang}/contact"`), url);
  const products = header.split('id="nav-panel-products"')[1].split("</ul>")[0];
  const links = [...products.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  assert.ok(links.every(link => link.startsWith(`/${lang}/solutions/`) || link.startsWith(`/${lang}/sectors/`)), `Only commercial destinations in Products: ${url}`);
  for (const path of commercialPaths) assert.ok(links.includes(`/${lang}${path}`), path);
  assert.match(header, /class="nav-back" aria-label="[^"]+"/, url);
  const families = {
    sectors: ["food", "chains", "retail"],
    products: ["payments", "customers", "kitchen", "staff"],
    hardware: ["tablets", "terminals", "printers"],
    resources: ["calculators", "guides", "about"],
  };
  for (const [panel, groups] of Object.entries(families)) {
    const markup = header.split(`id="nav-panel-${panel}"`)[1].split("</ul>")[0];
    assert.deepEqual([...markup.matchAll(/class="nav-deeper" aria-controls="nav-([^"]+)"/g)].map(m => m[1]), groups, url);
    for (const group of groups) assert.ok(markup.includes(`id="nav-${group}"`), url);
    assert.equal(markup.includes(`href="/${lang}/solutions/pos"`), panel === "hardware", url);
  }
  for (const [group, paths] of Object.entries({
    food: [foodPath, foodPath + "/restaurants", ...serviceSlugs.map(servicePath)],
    payments: ["/solutions/payments", "/solutions/verifone", "/solutions/payment-links", "/solutions/invoices", "/solutions/qr-ordering"],
    customers: ["/solutions/customers", "/solutions/loyalty", "/solutions/promotions"],
    calculators: [toolsPath, toolsPath + "/food-cost-calculator", worksheetPath("delivery-profit")],
    kitchen: ["/solutions/kitchen-display", "/solutions/recipe-costing", "/solutions/inventory"],
    staff: ["/solutions/team", "/solutions/shifts"],
    guides: ["/help", "/guides/restaurant-pos-israel"],
  })) {
    const detail = header.split(`id="nav-${group}"`)[1].split("</li>")[0];
    for (const path of paths) assert.ok(detail.includes(`href="/${lang}${path}"`), group + " " + path);
  }
  return { logo, labels: header.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() };
}

for (const lang of ["he", "fr", "en"]) {
  const guestHelp = await fetch(`${base}/${lang}/help/guest`);
  assert.equal(guestHelp.status, 200);
  const guestHtml = await guestHelp.text();
  const commonNavigation = checkNavigation(guestHtml, lang, guestHelp.url);
  const guestMain = guestHtml.match(/<main\b[\s\S]*?<\/main>/)?.[0] || "";
  assert.ok(guestMain.includes(`href="/${lang}/solutions/online-ordering"`), `Guest help directs restaurant owners to localized online ordering: ${lang}`);
  const navigationTitles = {};
  const linkedProducts = new Set();
  const shortLabels = {
    he: { restaurant: "קופה למסעדה", ordering: "הזמנות אונליין", kitchen: "ניהול מטבח ומלאי" },
    fr: { restaurant: "Caisse restaurant", ordering: "Commandes en ligne", kitchen: "Gestion de cuisine" },
    en: { restaurant: "Restaurant POS", ordering: "Online ordering", kitchen: "Kitchen management" },
  }[lang];
  for (const source of ["/support", `/${lang}/support`]) {
    const response = await fetch(`${base}${source}?via=legacy`, {
      redirect: "manual",
      headers: { cookie: `foody-locale=${source === "/support" ? lang : lang === "he" ? "fr" : "he"}` },
    });
    assert.equal(response.status, source === "/support" ? 302 : 308);
    const target = new URL(response.headers.get("location"), base);
    assert.equal(target.pathname + target.search, `/${lang}/help?via=legacy`);
  }
  for (const path of paths) {
    const url = `${base}/${lang}${path}`;
    const response = await fetch(url);
    assert.equal(response.status, 200, url);
    const html = await response.text();
    assert.deepEqual(checkNavigation(html, lang, url), commonNavigation, `Shared navigation across help and marketing: ${url}`);
    checkMetaPixel(response, html, url);
    const csp = response.headers.get("content-security-policy") || "";
    for (const origin of ["https://www.googletagmanager.com", "https://www.google-analytics.com", "https://region1.google-analytics.com"]) assert.ok(csp.includes(origin), `Consent-gated Google endpoint allowed by CSP: ${url}`);
    assert.doesNotMatch(html, /<script[^>]+src="https:\/\/www\.googletagmanager\.com/, `No Google library loaded before browser opt-in: ${url}`);
    assert.ok(html.includes('class="footer-preferences"'), `Google preferences can be reopened from the footer: ${url}`);
    const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0] || "";
    if (!commercialPaths.includes(path)) {
      for (const target of commercialPaths) {
        if (main.includes(`href="/${lang}${target}"`)) linkedProducts.add(target);
      }
    }
    if (commercialPaths.includes(path)) {
      const slug = path.split("/").pop();
      const product = productPages[slug];
      const screen = product.capture(lang);
      assert.ok(main.includes(`data-solution="${slug}"`), url);
      assert.doesNotMatch(main, /href="\/(he|fr|en)\/(help|guides)\//, url);
      assert.ok(main.includes(`href="/${lang}/contact${product.offer ? "?offer=" + product.offer : ""}"`), url);
      assert.ok(main.includes(`href="/${lang}/pricing"`), url);
      assert.ok(main.includes(`src="${screen}"`) && main.includes(`href="${screen}"`), url);
      const photo = product.photo(lang);
      assert.ok(main.includes(photo) || main.includes(encodeURIComponent(photo)), url);
      for (const asset of [screen, photo]) {
        const response = await fetch(base + asset, { method: "HEAD" });
        assert.equal(response.status, 200, asset);
        assert.match(response.headers.get("content-type"), /^image\//, asset);
      }
      for (const key of product.related) assert.ok(main.includes(`href="/${lang}${productPath(key)}"`), url);
    }
    const schemas = [...main.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    for (const pair of [
      ["/tools/food-cost-calculator", worksheetPath("dish-margin")],
      [worksheetPath("delivery-profit"), worksheetPath("order-commission")],
    ]) {
      if (!pair.includes(path)) continue;
      const modes = main.match(/<nav class="calculator-modes"[\s\S]*?<\/nav>/)?.[0];
      for (const target of pair) assert.ok(modes?.includes(`href="/${lang}${target}"`), url);
      assert.equal((modes.match(/aria-current="page"/g) || []).length, 1, url);
    }
    if (path === worksheetPath("pos-cost")) {
      assert.match(main, /id="software"[^>]*value="490"/, url);
      assert.doesNotMatch(main, /id="setup"/, url);
    }
    if (discoveryPaths.includes(path) || path === foodPath) {
      const find = type => schemas.find(item => item["@type"] === type);
      assert.equal((main.match(/<h1\b/g) || []).length, 1, url);
      assert.ok(html.includes(`hrefLang="x-default" href="${canonicalBase}/he${path}"`), url);
      if (path === toolsPath || path === foodPath) {
        const items = find("CollectionPage")?.mainEntity?.itemListElement;
        assert.equal(items?.length, path === toolsPath ? 6 : 5, url);
        if (path === toolsPath) {
          assert.deepEqual([...main.matchAll(/data-tool-group="([^"]+)"/g)].map(m => m[1]), ["dish", "delivery", "invoice", "budget"]);
          assert.deepEqual(items.map(item => new URL(item.url).pathname.split("/").pop()), [
            "food-cost-calculator", "dish-margin-calculator", "delivery-profit-calculator",
            "order-commission-calculator", "supplier-variance-calculator", "pos-cost-calculator",
          ]);
        } else {
          assert.ok(main.includes('class="sector-navigation"') && main.includes('id="business-types"'), url);
          for (const id of ["business-types", "features", "plans"]) {
            assert.ok(main.includes(`href="#${id}"`) && main.includes(`id="${id}"`), `Local sector navigation: ${id} at ${url}`);
          }
          for (const slug of ["inventory", "promotions", "shifts"]) {
            assert.ok(main.includes(`data-service-example="${slug}"`) && main.includes(`href="/${lang}/solutions/${slug}"`), `Service example links to the product: ${url}`);
          }
          assert.deepEqual([...main.matchAll(/data-sector-plan="([^"]+)"/g)].map(m => m[1]), ["restaurant", "ordering", "kitchen"]);
          for (const key of ["restaurant", "ordering", "kitchen"]) {
            assert.ok(main.includes(`href="/${lang}/pricing#plan-${key}"`), `Plan details: ${key} at ${url}`);
          }
          assert.equal(find("FAQPage")?.mainEntity?.length, 3, url);
        }
        for (const item of items) assert.ok(main.includes(`href="${new URL(item.url).pathname}"`), url);
      } else if (serviceSlugs.map(servicePath).includes(path)) {
        assert.equal(find("BreadcrumbList")?.itemListElement?.at(-1)?.item, canonicalBase+"/"+lang+path, url);
        assert.equal(find("WebPage")?.inLanguage, lang, url);
        assert.ok(worksheetSlugs.some(key => main.includes(`href="/${lang}${worksheetPath(key)}"`)), url);
        for(const id of ["plan-restaurant","setup-fees","premium-support"])
          assert.ok(main.includes(`href="/${lang}/pricing#${id}"`),url);
        assert.ok(main.includes("service-hero-photo") && main.includes("workflow"), url);
      } else {
        assert.equal(find("WebApplication")?.isAccessibleForFree, true, url);
        assert.equal(find("BreadcrumbList")?.itemListElement?.at(-1)?.item, canonicalBase+"/"+lang+path, url);
        assert.ok(main.includes("calculator-explanation") && main.includes("worksheet-output"), url);
      }
    }
    if (path === "") {
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || "";
      const heading = main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || "";
      assert.ok(title.endsWith(" | Foody POS"), `Official brand in the homepage search title: ${url}`);
      const management = { he: "ניהול מסעדה", fr: "gestion de restaurant", en: "restaurant management" }[lang];
      for (const value of [title, heading]) assert.ok(value.toLowerCase().includes(management), `Restaurant management in the title and H1: ${url}`);
      assert.ok(heading.startsWith("Foody POS"), `Official brand is visible in the primary heading: ${url}`);
      assert.ok(main.includes('data-home-retail-link') && main.includes(`href="/${lang}/sectors/retail"`), `Direct shop path: ${url}`);
      const opening = main.split('id="modules"')[0];
      const scenes = [`register-victa-mini-${lang}`, `victa-portable-${lang}`, `tickets-${lang}`, `order-${lang}`];
      const images = [...opening.matchAll(/<img\b[^>]*class="service-photo"[^>]*>/g)].map(([tag]) => tag);
      assert.equal(images.length, scenes.length, `Four service photographs: ${url}`);
      images.forEach((tag, i) => {
        assert.ok(tag.includes(scenes[i] + ".webp"), `Photo ${i + 1} matches the locale and service: ${url}`);
        assert.match(tag, /alt="[^"]+"/, `Localized photo description: ${url}`);
        assert.equal(/fetchpriority="high"/i.test(tag), i === 0, `Only the first photo has priority: ${url}`);
      });
      assert.match(images[0], /alt="[^"]*Verifone Victa Mini[^"]*"/, url);
      assert.match(images[1], /alt="[^"]*Verifone Victa Portable[^"]*"/, url);
      const controls = opening.match(/<div class="scene-controls">([\s\S]*?)<\/div>/)?.[1] ?? "";
      const dots = [...controls.matchAll(/<button\b[^>]*>/g)].map(([tag]) => tag);
      assert.equal(dots.length, scenes.length, `One dot per photo: ${url}`);
      dots.forEach((dot, i) => {
        assert.ok(dot.includes(`aria-pressed="${i === 0}"`), url);
        const alt = images[i].match(/alt="([^"]+)"/)?.[1];
        assert.ok(dot.includes(`aria-label="${alt}"`), url);
      });
      assert.doesNotMatch(opening, /scene-motion|showcase-bill|paiement-terrasse|service-tel-aviv/, url);
      assert.ok(opening.includes(`href="/${lang}/contact"`), `Request a demo in the visitor’s language: ${url}`);
      assert.ok(main.includes('class="pos-budget"') && main.includes(`href="/${lang}/pricing#plan-restaurant"`), `Public POS budget links to the matching plan: ${url}`);
      assert.ok(main.includes("kitchen-israel.webp"), `Kitchen service photograph on the home page: ${url}`);
      assert.ok(main.includes('data-showcase="management"') && main.includes("/assets/product/food-cost-"), `Management demo on the homepage: ${url}`);
      const story = main.match(/<a\b[^>]*class="hero-story"[^>]*>[\s\S]*?<\/a>/)?.[0] || "";
      assert.ok(story.includes('href="#story"'), `Hero links directly to the founders’ story: ${url}`);
      const founders = { he: "מסעדנים", fr: "restaurateurs", en: "restaurateurs" }[lang];
      const motto = opening.match(/<p class="founders-line">([\s\S]*?)<\/p>/)?.[1] || "";
      assert.equal(motto.split(founders).length - 1, 2, `Restaurateurs speak to restaurateurs: ${url}`);
      assert.ok(opening.indexOf(motto) < opening.indexOf("<h1"), `Founders’ message leads: ${url}`);
      const section = main.match(/<section\b[^>]*id="story"[^>]*>[\s\S]*?<\/section>/)?.[0] || "";
      assert.match(section, /<h2\b[^>]*>[^<]*Foody[^<]*<\/h2>/, `Named story on the homepage: ${url}`);
      const intro = section.match(/<p>(.*?)<\/p>/s)?.[1] || "";
      for (const place of storyPlaces[lang]) {
        assert.ok(intro.includes(place), `Homepage tells the story in ${place} without a click: ${url}`);
      }
      assert.ok(section.includes("bistrot-france.webp"), `Bistro photo on the homepage: ${url}`);
      assert.ok(section.includes(`href="/${lang}/about"`), `Story leads to the localized About page: ${url}`);
      const organization = schemas.find(schema => schema["@type"] === "Organization");
      const website = schemas.find(schema => schema["@type"] === "WebSite");
      assert.equal(organization?.name, "Foody POS", `Organization and site use the same brand: ${url}`);
      assert.equal(website?.name, organization.name);
      assert.equal(organization?.telephone, "+972537081799");
    }
    if (["", "/guides/restaurant-pos-israel", "/guides/restaurant-inventory-israel"].includes(path)) {
      const restaurantLinks = [...main.matchAll(new RegExp(`<a\\b[^>]*href="/${lang}/sectors/food-beverage/restaurants"[^>]*>([\\s\\S]*?)</a>`, "g"))];
      const category = { he: "קופות למסעדות", fr: "Caisses pour restaurants", en: "POS for restaurants" }[lang];
      assert.ok(restaurantLinks.some(match => match[1].includes(category)), `Contextual restaurant-category link in homepage or guide: ${url}`);
    }
    if (path === "" || path === "/sectors/food-beverage/restaurants") {
      const heading = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || "";
      assert.ok(heading.includes({ he: "בישראל", fr: "Israël", en: "Israel" }[lang]), `Israeli service scope is visible in the primary heading: ${url}`);
    }
    if (path === "") {
      const heroLink = main.match(/<a\b[^>]*data-home-restaurant-link[^>]*>[\s\S]*?<\/a>/)?.[0] || "";
      assert.ok(heroLink.includes(`href="/${lang}/sectors/food-beverage/restaurants"`), `Homepage hero points directly to its localized restaurant offering: ${url}`);
    }
    for (const reference of marketingHelpReferences(main, url, publishedHelp, canonicalBase)) {
      if (!helpReferences.has(reference.pathname)) helpReferences.set(reference.pathname, { ...reference, fragments: new Set() });
      if (reference.fragment) helpReferences.get(reference.pathname).fragments.add(reference.fragment);
    }
    if (path === "/guides/restaurant-inventory-israel") {
      const article = [...main.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).find(schema => schema["@type"] === "Article");
      assert.equal(article?.inLanguage, lang, `Inventory guide language: ${url}`);
      assert.equal(article?.mainEntityOfPage, `${canonicalBase}/${lang}${path}`, `Inventory guide canonical entity: ${url}`);
      assert.ok(main.includes('data-inventory-guide'), `Guide is rendered without JavaScript: ${url}`);
      for (const target of ["/help/kitchen/stock-management", "/help/kitchen/preparations", "/help/kitchen/daily-operations", "/help/kitchen/suppliers-and-purchases", "/help/kitchen/food-cost", "/tools/food-cost-calculator", "/demos/kitchen", "/solutions/kitchen"]) assert.ok(main.includes(`href="/${lang}${target}"`), `Inventory guide source/resource link: ${target}`);
    }
    if (["/sectors/food-beverage/restaurants", "/solutions/kitchen", "/compare/tabit", "/tools/food-cost-calculator"].includes(path)) assert.ok(main.includes(`href="/${lang}/guides/restaurant-inventory-israel"`), `Contextual discovery link outside navigation/footer: ${url}`);
    if (path === "/guides/restaurant-pos-israel") {
      const article = [...main.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).find(schema => schema["@type"] === "Article");
      assert.equal(article?.inLanguage, lang, `Guide Article language: ${url}`);
      assert.equal(article?.mainEntityOfPage, `${canonicalBase}/${lang}${path}`, `Guide canonical entity: ${url}`);
      assert.ok(main.includes(new Intl.NumberFormat(`${lang}-IL`).format(639)), `Monthly subscription for three active devices: ${url}`);
      assert.ok(main.includes(new Intl.NumberFormat(`${lang}-IL`).format((490 + 149) * 12)), `Twelve monthly payments with a third device: ${url}`);
      for (const target of ["/pricing", "/solutions/kitchen", "/solutions/online-ordering", "/compare/tabit"]) assert.ok(main.includes(`href="/${lang}${target}"`), `Guide product/source link: ${target}`);
    }
    if (path === "/tools/food-cost-calculator") {
      assert.ok(main.includes('data-food-cost-calculator'), `Calculator is server rendered: ${url}`);
      assert.ok(main.includes('data-calculator-percent'), `Default cost result is visible without hydration: ${url}`);
      assert.ok(main.includes('28%') || main.includes('28<!-- -->%'), `Worked example food-cost percentage: ${url}`);
      assert.ok(main.includes('href="/' + lang + '/help/kitchen/food-cost"'), `Calculator links to its procedure: ${url}`);
    }
    if (path === "/tools/supplier-variance-calculator") {
      assert.ok(main.includes('data-supplier-variance-calculator'), `Supplier calculator is server rendered: ${url}`);
      assert.ok(main.includes('data-supplier-total-minor="30000"'), `Default supplier result is available without JavaScript: ${url}`);
      assert.deepEqual([...main.matchAll(/data-example-total-minor="([^"]+)"/g)].map(match => Number(match[1])), [30000, 4000, 8000], `Three independently reconciled document examples: ${url}`);
      assert.deepEqual([...main.matchAll(/data-supplier-document="([^"]+)"/g)].map(match => match[1]), ["reference", "delivery", "invoice"], `Reference, delivery and invoice documents are present: ${url}`);
      assert.ok(main.includes('id="negotiated-prices"'), `Negotiated price and validity context is server rendered: ${url}`);
      const evidence = main.match(/<section id="invoice-price-evidence">([\s\S]*?)<\/section>/)?.[1] || "";
      assert.ok(evidence.includes('href="https://supy.io/the-spread"') && /22[.,]7/.test(evidence), `Invoice-level statistic has a visible primary source: ${url}`);
      assert.ok(!main.includes('data-food-cost-calculator'), `Supplier worksheet is separate from the food-cost worksheet: ${url}`);
      for (const target of ["/help/kitchen/suppliers-and-purchases", "/help/kitchen/delivery-note-import", "/tools/food-cost-calculator"]) assert.ok(main.includes(`href="/${lang}${target}"`), `Supplier calculator source/resource link: ${url}: ${target}`);
      const software = [...main.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).find(schema => schema["@type"] === "WebApplication");
      assert.equal(software?.url, `${canonicalBase}/${lang}${path}`);
      assert.equal(software?.isAccessibleForFree, true);
      assert.ok(!main.includes('type="file"'), `The public worksheet does not request supplier uploads: ${url}`);
    }
    if (path === "/solutions/kitchen") {
      const software = schemas.find(schema => schema["@type"] === "SoftwareApplication");
      const worked = main.match(/id="recipe-cost">([\s\S]*?)<\/section>/)?.[1] || "";
      assert.ok(worked.includes("112") && /28\s*%/.test(worked) && worked.includes("/tools/food-cost-calculator"));
      assert.equal(software?.offers.price, 690, `Standalone Kitchen offer retains its approved rate: ${url}`);
      const questions = schemas.find(schema => schema["@type"] === "FAQPage")?.mainEntity;
      assert.equal(questions?.length, 6, `Kitchen scope and purchasing answers are localized: ${url}`);
      assert.ok(questions.some(question => question.acceptedAnswer.text.includes("690") && question.acceptedAnswer.text.includes(navigationTitles.kitchen)), `Kitchen standalone pricing is visible: ${url}`);
      for (const target of ["/help/kitchen/stock-management", "/help/kitchen/data-and-sales-links"]) assert.ok(main.includes(`href="/${lang}${target}"`), `Kitchen inventory and sales claims link to their procedures: ${target}`);
    }
    if (path === "/tools/food-cost-calculator") assert.ok(main.includes('id="recipe-versus-actual"'), `Recipe estimate and actual consumption are distinguished without JavaScript: ${url}`);
    if (path === "/guides/restaurant-inventory-israel") {
      assert.ok(main.includes('id="software-scope"'), `Inventory purchasing scope is server rendered: ${url}`);
      assert.ok(main.includes(`href="/${lang}/pricing#plan-kitchen"`), `Inventory guide exposes the relevant localized price: ${url}`);
    }
    if (lang === "he") {
      const expected = {"/pricing": "מחיר קופה למסעדה", "/solutions/kitchen": "תוכנה לניהול מטבח", "/guides/restaurant-inventory-israel": "ניהול מלאי למסעדות", "/tools/food-cost-calculator": "פוד קוסט למסעדה"}[path];
      if (expected) assert.ok(main.includes(expected), `Hebrew destination answers its primary search intent: ${url}`);
    }
    if (path === "/demos/kitchen") {
      assert.deepEqual([...main.matchAll(/data-product-walkthrough="([^"]+)"/g)].map(match => match[1]), ["sale-to-stock", "supplier-receipt", "companion-day"], `Three documented screen walkthroughs: ${url}`);
      assert.ok(main.includes('/help/kitchen/suppliers-and-purchases'), `Supplier workflow links to its procedure: ${url}`);
    }
    if (path === "/contact") {
      const fields = main.match(/<(?:input|select)\b[^>]*>/g) ?? [];
      assert.deepEqual(fields.filter(tag => /\brequired\b/.test(tag)).map(tag => tag.match(/name="([^"]+)"/)?.[1]),
        ["first_name", "business_name", "phone"], "A callback does not require email: " + url);
      assert.ok(main.includes('name="offer"') && main.includes('name="email"'), "Offer selection and optional email: " + url);
    }
    if (path === "/about" || path === "/contact") {
      assert.ok(main.includes('href="tel:+972537081799"'), `Owner-approved professional phone: ${url}`);
      assert.ok(main.includes('08:00') && main.includes('20:00') && main.includes('15:00'), `Owner-approved contact hours: ${url}`);
      assert.ok(!main.includes('Schwartz'), `Private verification address is not published: ${url}`);
    }
    if (path === "/about") {
      assert.ok(main.includes('href="https://apps.apple.com/il/app/foody-pos/id6758894756"'), `Official publisher page links to its verified iPad app: ${url}`);
      assert.ok(main.includes("bistrot-france.webp"), `Bistro photograph on the About page: ${url}`);
      const intro = main.match(/<header\b[\s\S]*?<\/header>/)?.[0] || "";
      for (const place of storyPlaces[lang]) {
        assert.ok(intro.includes(place), `Founders’ story includes ${place}: ${url}`);
      }
      assert.doesNotMatch(main, /inclus dans Foody Restaurant|included in Foody Restaurant|כלול ב־Foody Restaurant/, `Online is an optional module: ${url}`);
    }
    const workflow = { "/sectors/food-beverage/restaurants": "restaurants", "/solutions/kitchen": "kitchen", "/solutions/online-ordering": "ordering", "/solutions/pos": "pos" }[path];
    if (workflow) {
      assert.ok(main.includes(`data-acquisition-workflow="${workflow}"`), `Server-rendered buying workflow: ${url}`);
      assert.ok(main.includes(`href="/${lang}/guides/restaurant-pos-israel"`), `Product links to localized buying guide: ${url}`);
    }
    if (path === "/solutions/pos" || path === "/sectors/food-beverage/restaurants") {
      assert.equal(schemas.filter(schema => schema["@type"] === "SoftwareApplication").length, 1, `One Restaurant application: ${url}`);
      const software = schemas.find(schema => schema["@type"] === "SoftwareApplication");
      assert.equal(software?.url, `${canonicalBase}/${lang}/sectors/food-beverage/restaurants`);
      assert.equal(software?.name, "Foody Restaurant");
      assert.equal(software?.["@id"], `${canonicalBase}/#restaurant-software`);
      assert.equal(software?.isPartOf, undefined);
      assert.equal(software?.offers.price, 490, `POS is priced through Restaurant: ${url}`);
      assert.equal(software?.offers.url, `${canonicalBase}/${lang}/pricing#plan-restaurant`, `POS offer links to Restaurant: ${url}`);
      assert.equal(software?.offers.priceCurrency, "ILS");
      assert.deepEqual(software?.sameAs, ["https://apps.apple.com/il/app/foody-pos/id6758894756"], `POS software identifies its verified App Store listing: ${url}`);
      assert.equal(software?.offers.priceSpecification.valueAddedTaxIncluded, false);
      assert.equal(software?.offers.priceSpecification.unitText, "month");
    }
    if (path === "/solutions/pos") {
      const hero = main.split('class="solution-hero-visual"')[1]?.split("</section>")[0] || "";
      assert.equal((hero.match(/<button[^>]*class="product-tile /g) || []).length, 4, "Illustrative POS has four interactive items: " + url);
      assert.ok(hero.includes('class="order-total"') && hero.includes('class="preview-pay"'), "Demo includes total and simulated payment: " + url);

      assert.equal(schemas.find(schema => schema["@type"] === "FAQPage")?.mainEntity.length, 5, `POS FAQ has complete localized answers: ${url}`);
      assert.ok(main.includes("490") && main.includes("149"), `Visible licence prices and offer distinctions: ${url}`);
      if (lang === "he") {
        const licence = schemas.find(schema => schema["@type"] === "FAQPage").mainEntity
          .map(item => item.acceptedAnswer.text).find(answer => answer.includes("149"));
        assert.match(licence, /2 עמדות קופה פעילות.*ללא חיוב לפי מספר העובדים.*עמדת קופה נוספת עולה 149/);
        assert.doesNotMatch(main, /רישיון קופה אישי אחד|כל עובד נוסף שמשתמש בקופה/);
      }
      for (const target of ["/help/orders/taking-an-order-pos", "/help/orders/courses-and-kitchen-release", "/help/payments/pos-checkout", "/sectors/food-beverage/restaurants"]) assert.ok(main.includes(`href="/${lang}${target}"`), `POS source or offering link: ${target}`);
      const heading = main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || "";
      assert.ok(heading.includes("iPad") && heading.includes("Android"), `POS heading identifies the supported platforms: ${url}`);
    }
    if (path === "/solutions/kitchen" || path === "/compare/tabit") {
      assert.ok(main.includes('id="product-captures"'), `Real product evidence included: ${url}`);
      const capture = lang === "he" ? "food-cost-he-dark.png" : lang === "en" ? "food-cost-en.png" : "food-cost-fr.png";
      assert.ok(main.includes(`href="/assets/product/${capture}"`), `Full-size inspected capture: ${url}`);
    }
    const independentPlans = {
      restaurant: ["/sectors/food-beverage/restaurants", 490],
      ordering: ["/solutions/online-ordering", 390],
      kitchen: ["/solutions/kitchen", 690],
    };
    if (["", "/pricing", ...Object.values(independentPlans).map(([route]) => route)].includes(path)) {
      const statement = main.match(/<p\b[^>]*data-module-choice[^>]*>([\s\S]*?)<\/p>/)?.[1] || "";
      assert.match(statement, { he: /חבילת בסיס/, fr: /abonnement de base/, en: /base subscription/ }[lang], `No base subscription is required: ${url}`);
      assert.ok(main.indexOf("data-module-choice") < main.indexOf("</section>"), `Module choice is visible in the first section: ${url}`);
    }
    if (path === "") {
      const menu = main.match(/<div class="module-menu">([\s\S]*?)<\/nav>/)?.[1] || "";
      const links = [...menu.matchAll(/<a\b[^>]*data-module-link="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)];
      assert.deepEqual(links.map(([, plan]) => plan), Object.keys(independentPlans), `Direct access to each standalone module: ${url}`);
      for (const [link, plan] of links) {
        const [route, amount] = independentPlans[plan];
        assert.ok(link.includes(`href="/${lang}${route}"`) && link.includes(String(amount)), `Standalone price and destination for ${plan}: ${url}`);
      }
    }
    for (const plan of ["ordering", "kitchen"]) {
      const [route, amount] = independentPlans[plan];
      if (path !== route) continue;
      const intro = main.split("</section>")[0];
      assert.ok(intro.includes(`data-standalone-price="${plan}"`) && intro.includes(String(amount)), `Single module price: ${url}`);
      const compatibility = intro.match(/<details[^>]*data-external-pos[^>]*>([\s\S]*?)<\/details>/)?.[1] || "";
      assert.match(compatibility, { he: /הצעת מחיר נפרדת/, fr: /devis séparé/, en: /quoting the integration separately/ }[lang], `External POS integration is separately quoted: ${url}`);
      assert.ok(compatibility.includes(`href="/${lang}/contact?offer=${plan}"`), `Compatibility contact: ${url}`);
    }
    assert.doesNotMatch(html, /Foody Caisse|Foody קופה|Foody POS and Foody Restaurant/i, `No additional POS subscription: ${url}`);
    if (path === "" || path === "/about") {
      const block = main.match(/class="feature-columns">([\s\S]*?)<\/section>/)?.[1] || "";
      const destinations = [...block.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]*)/g)]
        .filter(([, , text]) => text.startsWith("Foody "))
        .map(([, href, text]) => [text.trim(), href]);
      assert.deepEqual(destinations.slice(0, 3), [
        ["Foody Restaurant", `/${lang}/sectors/food-beverage/restaurants`],
        ["Foody Online", `/${lang}/solutions/online-ordering`],
        ["Foody Kitchen", `/${lang}/solutions/kitchen`],
      ], `Three official modules on ${url}`);
    }
    const mentions = [
      ...main.matchAll(
        /<a\b[^>]*class="product-mention"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,
      ),
    ];
    for (const [, href, label] of mentions) {
      assert.ok(
        href.startsWith(`/${lang}/`),
        `Product mention retains language: ${url}`,
      );
      assert.notEqual(
        href,
        `/${lang}${path}`,
        `No contextual link to the current page: ${url}`,
      );
      assert.ok(!label.includes("<a"), `No nested product links: ${url}`);
    }
    assert.ok(
      html.includes(
        `<html lang="${lang}" dir="${lang === "he" ? "rtl" : "ltr"}"`,
      ),
      `Server-rendered document language: ${url}`,
    );
    assert.equal(
      (html.match(/<h1(?:\s|>)/g) || []).length,
      1,
      `Exactly one primary heading: ${url}`,
    );
    assert.ok(html.includes('id="main-content"'), `Skip link target: ${url}`);
    assert.ok(
      html.includes(`rel="canonical" href="${canonicalBase}/${lang}${path}"`),
      `Self canonical: ${url}`,
    );
    for (const alternate of ["he", "fr", "en"])
      assert.ok(
        html.includes(
          `hrefLang="${alternate}-IL" href="${canonicalBase}/${alternate}${path}"`,
        ),
        `Localized alternate: ${url}`,
      );
    assert.ok(
      !html.includes('name="robots" content="noindex'),
      `Indexable acquisition page: ${url}`,
    );
    const ogImage = /<meta property="og:image" content="([^"]+)"/.exec(html)?.[1];
    const twitterImage = /<meta name="twitter:image" content="([^"]+)"/.exec(html)?.[1];
    const imageAlt = /<meta property="og:image:alt" content="([^"]+)"/.exec(html)?.[1];
    assert.equal(ogImage, twitterImage, `Same resource image for Open Graph and Twitter: ${url}`);
    if (path === "") {
      assert.equal(ogImage, `${canonicalBase}${getShareCard(lang, "", social[lang].title).image}`, `Approved home sharing image: ${url}`);
      assert.equal(imageAlt, social[lang].alt, `Home sharing description: ${url}`);
    } else {
      assert.ok(ogImage?.startsWith(`${canonicalBase}/assets/sharing/${lang}/`), `Image matches the resource language: ${url}`);
      assert.notEqual(imageAlt,social[lang].alt, `Resource-specific image description: ${url}`);
      const imageResponse = await fetch(`${base}${new URL(ogImage).pathname}`);
      assert.equal(imageResponse.status,200, `Resource sharing image can be fetched without JavaScript: ${url}`);
      const mime = ogImage.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
      assert.ok(imageResponse.headers.get('content-type')?.startsWith(mime));
    }
    if (path === "") {
      for (const [attribute, prefix] of [["property", "og"], ["name", "twitter"]]) {
        for (const field of ["title", "description"]) {
          assert.ok(
            html.includes(`${attribute}="${prefix}:${field}" content="${social[lang][field === "title" ? "shareTitle" : "shareDescription"]}"`),
            `Concise localized sharing ${field}: ${url}`,
          );
        }
      }
      assert.equal(
        html.match(/<title>([^<]+)<\/title>/)?.[1], social[lang].title,
        `Search title stays independent of sharing: ${url}`,
      );
    }
    assert.ok(
      response.headers
        .get("content-security-policy")
        ?.includes("object-src 'none'"),
      `Security headers: ${url}`,
    );
    if (path === "") {
      for (const landmark of ["header", "footer"]) {
        const markup = html.match(
          new RegExp(`<${landmark}\\b[\\s\\S]*?</${landmark}>`),
        )?.[0];
        assert.ok(markup, `${landmark} rendered: ${url}`);
        assert.deepEqual(
          [...markup.matchAll(/data-product="([^"]+)"/g)].map(
            (match) => match[1],
          ),
          ["restaurant", "ordering", "kitchen"],
          `The three subscriptions appear in pricing order in ${landmark}: ${url}`,
        );
        const moduleNames = { restaurant: "Foody Restaurant", ordering: "Foody Online", kitchen: "Foody Kitchen" };
        for (const [plan, route, detail] of [
          ["restaurant", "/sectors/food-beverage/restaurants", "/solutions/pos"],
          ["ordering", "/solutions/online-ordering", null],
          ["kitchen", "/solutions/kitchen", "/solutions/kitchen-companion"],
        ]) {
          const item = markup.match(
            new RegExp(`data-product="${plan}"[\\s\\S]*?</${landmark === "header" ? "a" : "li"}>`),
          )?.[0];
          assert.ok(
            item?.includes(`href="/${lang}${route}"`),
            `Product destination: ${landmark}/${plan}/${lang}`,
          );
          if (detail && (landmark === "footer" || plan === "kitchen")) {
            assert.ok(
              (landmark === "header" ? markup.split('id="nav-kitchen"')[1].split("</li>")[0] : item).includes(`href="/${lang}${detail}"`),
              `Included feature nested under ${plan}: ${url}`,
            );
          }
          const title = landmark === "header"
            ? item.match(/<small[^>]*>([^<]+)<\/small>/)?.[1]
            : item.match(/<a\b[^>]*>([\s\S]*?)<\/a>/)?.[1];
          assert.equal(title, moduleNames[plan], `Official module name in ${landmark}: ${url}`);
          if (landmark === "header") {
            navigationTitles[plan] = title;
            assert.ok(item.includes(shortLabels[plan]), `Descriptive product label in the navigation: ${plan} on ${url}`);
          }
          else
            assert.equal(
              title,
              navigationTitles[plan],
              `Footer product label matches menu: ${plan}/${lang}`,
            );
        }
      }
    }
    if (path === "/pricing") {
      assert.ok(main.includes(`href="/${lang}${worksheetPath("pos-cost")}"`), url);
      const delivery = main.match(/<section\b[^>]*id="plan-delivery"[\s\S]*?<\/section>/)?.[0];
      assert.ok(delivery?.includes("Google Maps"), "Delivery identifies the mapping service: " + url);
      const licenceNote = main.match(
        /<p\b[^>]*data-pricing-licences[^>]*>([\s\S]*?)<\/p>/,
      )?.[1];
      const deviceBased = pricingCatalogue?.products.find(p => p.id === 'restaurant')?.included.pos_users_unlimited ?? !pricingCatalogue;
      const policy = deviceBased ? {he: 'עמדות', fr: 'postes actifs', en: 'active POS devices'} : {he: 'מכסות נפרדות', fr: 'quotas distincts', en: 'separate quotas'};
      assert.ok(licenceNote?.includes(policy[lang]), 'Licence policy is explicit: ' + url);
      const visibleText = (markup) => markup.replace(/<[^>]*>/g, "").replace(/\s/g, "");
      const amountText = (amount) => visibleText(
        new Intl.NumberFormat(lang === "he" ? "he-IL" : lang, {
          minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
        }).format(amount) + " ₪",
      );
      const moduleKeys = [...main.matchAll(/data-pricing-plan="([^"]+)"/g)].map(match => match[1]);
      assert.deepEqual(moduleKeys, ["restaurant", "ordering", "kitchen"], "Three independent modules: " + url);
      for (const [key, amount, route] of [
        ["restaurant", 490, "/sectors/food-beverage/restaurants"],
        ["ordering", 390, "/solutions/online-ordering"],
        ["kitchen", 690, "/solutions/kitchen"],
      ]) {
        const card = main.match(new RegExp('data-pricing-plan="' + key + '"[\\s\\S]*?</article>'))?.[0];
        assert.ok(card?.includes('class="pricing-setup-link" href="#setup-fees"'), `Included onboarding is linked for ${key}: ${url}`);
        assert.ok(card?.includes(navigationTitles[key]), "Module matches product navigation: " + key + " " + url);
        assert.ok(main.includes('id="plan-' + key + '"'), "Module anchor: " + key + " " + url);
        assert.ok(card.includes('href="/' + lang + route + '"'), "Module links to its product: " + key + " " + url);
        const published = pricingCatalogue?.products.find(product => product.id === key);
        assert.ok(card.includes('href="/' + lang + '/contact?offer=' + key + '"'), "Offer-specific demo: " + url + " " + key);
        const included = { fr: "Mise en service et formation incluses", en: "Setup and training included", he: "הקמה והדרכה כלולות במנוי" }[lang];
        assert.ok(visibleText(card).includes(visibleText(included)), `Setup and training included for ${key}: ${url}`);
        assert.ok(!card.includes('class="plan-initial"'), "No extra initial amount: " + url);
        assert.ok(visibleText(card).includes(amountText(published ? published.monthly_minor / 100 : amount)), "Module monthly price: " + key + " " + url);
        const glance = main.match(/<div class="pricing-glance">([\s\S]*?)<\/div>/)?.[1] || "";
        const shortcut = glance.match(new RegExp(`href="#plan-${key}"(.*?)</a>`))?.[1];
        assert.ok(shortcut?.includes(shortLabels[key]), `Descriptive pricing shortcut: ${key} on ${url}`);
        const heading = card.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] || "";
        assert.ok(heading.includes(navigationTitles[key]) && /class="pricing-module-intro">[^<]+</.test(heading));
        assert.ok(shortcut && visibleText(shortcut).includes(amountText(published ? published.monthly_minor / 100 : amount)), `Headline price matches ${key}: ${url}`);
        if (published) {
          for (const feature of published.capabilities) assert.ok(card.includes(pricingCatalogue.capabilities.find(row => row.key === feature).name[lang]), "Published capability is displayed: " + feature);
        } else {
          assert.equal(card.includes("QR"), key === "restaurant", "Table QR belongs to Restaurant: " + url);
          assert.equal(card.includes(lang === "fr" ? "Foody Compagnon" : "Foody Companion"), key === "kitchen");
        }
        assert.doesNotMatch(card, /hébergement|hosting|אחסון/i, "Module does not claim site hosting: " + url);
      }
      if (!pricingCatalogue) {
        assert.ok(main.includes('data-pricing-bundle="integral"'), "Recommended all-module offer: " + url);
        assert.ok(main.includes('data-pricing-bundle="restaurant-orders"'), "Restaurant and ordering bundle: " + url);
      } else {
        for (const plan of pricingCatalogue.plans) assert.ok(main.includes(plan.name[lang]), "Published composed plan is displayed: " + url);
        for (const tariff of pricingCatalogue.tariffs.filter(row => (deviceBased ? ['extraChef','extraKDS'] : ['extraEmployee','extraPOSDevice']).includes(row.id))) assert.ok(main.includes(tariff.name[lang]), "Separate licence tariff is displayed: " + url);
      }
      assert.doesNotMatch(main, /data-quote-total|quote-summary|type="checkbox"/, "Pricing has no interactive quote: " + url);

      for (const [key, amount] of Object.entries({extraPos: 149})) {
        const row = main.match(new RegExp('data-pricing-cost="' + key + '"[\\s\\S]*?</div>'))?.[0];
        assert.ok(row && visibleText(row).includes(amountText(amount)), "Separate " + key + " price: " + url);
      }
      const onboarding = main.match(/<section id="setup-fees"[\s\S]*?<\/section>/)?.[0] || "";
      const promise = { fr: "Mise en service et formation incluses", en: "Setup and training included", he: "הקמה והדרכה כלולות במנוי" }[lang];
      assert.ok(visibleText(onboarding).includes(visibleText(promise)), `Included in all subscriptions: ${url}`);
      assert.doesNotMatch(onboarding, /₪|data-pricing-cost|cost-amount/, `No onboarding tariffs: ${url}`);
      for (const key of ["setup", "orderingSetup", "training", "kitchenSetup"]) {
        assert.ok(onboarding.includes(`data-included="${key}"`), `Included service ${key}: ${url}`);
        assert.ok(!main.includes(`data-pricing-cost="${key}"`), `No separate charge for ${key}: ${url}`);
      }
      for (const [bundle] of main.matchAll(/<article[^>]*data-pricing-bundle=[\s\S]*?<\/article>/g)) {
        assert.ok(visibleText(bundle).includes(visibleText(promise)), `Included for bundles: ${url}`);
      }
      const premium = { he: "תמיכת פרימיום", fr: "Support premium", en: "Premium support" }[lang];
      for (const id of ["subscriptions", "setup-fees", "premium-support"]) {
        assert.ok(main.includes(`href="#${id}"`) && main.includes(`id="${id}"`), `Localized pricing navigation for ${id}: ${url}`);
      }
      assert.ok(main.includes(premium), `Premium support is identified: ${url}`);
      const premiumPosition = main.indexOf('id="premium-support"');
      const setupPosition = main.indexOf('id="setup-fees"');
      const paymentsPosition = main.indexOf('id="hardware-and-payments"');
      assert.ok(setupPosition >= 0 && premiumPosition > setupPosition && paymentsPosition > premiumPosition, "Payment fees follow included onboarding: " + url);
      const paymentRow = (key) => main.match(
        new RegExp('data-pricing-payment="' + key + '"[\\s\\S]*?</div>'),
      )?.[0];
      for (const [key, amounts] of Object.entries({
        "victa-portable": [1290],
        "victa-mobile": [1210],
        "victa-mini": [1190],
        "emv-service": [49],
        "emv-lab-repair": [15],
        "payment-gateway": [20],
        "sim-data": [10],
        "virtual-activation": [199],
        "virtual-service": [49],
        "virtual-overage": [0.05],
        "3d-secure": [249, 0.90],
      })) {
        const row = paymentRow(key);
        assert.ok(row && amounts.every(amount => visibleText(row).includes(amountText(amount))), "Separate " + key + " payment charges: " + url);
        if (key === "virtual-service") {
          const allowance = new Intl.NumberFormat(lang === "he" ? "he-IL" : lang).format(1000);
          assert.ok(row.includes(allowance), "Virtual terminal includes 1,000 monthly transactions: " + url);
        }
      }
      const includedServices = ["shva-license", "vhq-management"];
      const terminalOptions = main.slice(paymentsPosition).match(/<details class="pricing-payment-options">[\s\S]*?<\/article>/)?.[0];
      const terminalOptionKeys = ["emv-lab-repair", "payment-gateway", "sim-data", "dock-and-stand", "terminal-replacement", "terminal-transport"];
      for (const key of terminalOptionKeys) {
        assert.ok(terminalOptions?.includes('data-pricing-payment="' + key + '"'), "Terminal option " + key + " is separate from the monthly service: " + url);
      }
      for (const key of includedServices) {
        const row = paymentRow(key);
        assert.ok(row?.includes('data-pricing-payment-included="true"'), key + " is included in the EMV service: " + url);
        assert.ok(row.includes({ fr: "Inclus", he: "כלול", en: "Included" }[lang]));
        assert.doesNotMatch(visibleText(row), /₪/);
      }
      for (const key of ["emv-service", ...includedServices]) {
        assert.ok(!terminalOptions.includes('data-pricing-payment="' + key + '"'));
      }
      for (const key of ["dock-and-stand", "terminal-replacement", "terminal-transport", "additional-virtual-terminal"]) {
        const row = paymentRow(key);
        assert.ok(row?.includes({fr: "Sur devis", he: "בהצעת מחיר", en: "On request"}[lang]), key + " requires a quote: " + url);
      }
      for (const key of [
        "emv-service", ...includedServices, ...terminalOptionKeys,
        "virtual-activation", "virtual-service", "virtual-overage", "3d-secure", "additional-virtual-terminal",
      ]) {
        assert.match(
          paymentRow(key) ?? "",
          /<details class="pricing-service-help"><summary[^>]*>[\s\S]*?<\/summary><p>[^<]+<\/p><\/details>/,
          key + " explains the service in a disclosure: " + url,
        );
      }
      const faq = [...main.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .map(match => JSON.parse(match[1]))
        .find(schema => schema["@type"] === "FAQPage");
      assert.equal(faq?.mainEntity.length, pricingCatalogue ? 8 : 4, "Localized pricing FAQ: " + url);
      assert.ok(faq.mainEntity.some(({acceptedAnswer}) => ["Foody Restaurant", "Foody Online", "Foody Kitchen"].every(name => acceptedAnswer.text.includes(name))), `Keeping a POS and using one module is explained in pricing FAQ: ${url}`);
      assert.ok(faq.mainEntity.some(item => item.name.toLowerCase().includes(premium.toLowerCase())), `Support appears in the localized FAQ: ${url}`);
      assert.ok(faq.mainEntity.every(({ acceptedAnswer }) => !acceptedAnswer.text.includes("<a")));
      assert.ok(main.includes(pricingCatalogue
        ? { he: "המחירים והזכויות שאושרו נשמרים", fr: "Vos prix et droits acceptés sont conservés", en: "Your accepted prices and included rights remain unchanged" }[lang]
        : {he: "ללא התחייבות", fr: "sans engagement", en: "no minimum term"}[lang]), "Contract terms: " + url);
      assert.ok(main.includes('data-billing-period="monthly"'), "Monthly pricing is the server-rendered default: " + url);
      assert.ok(main.includes({he: "חודש במתנה", fr: "1 mois offert", en: "1 month free"}[lang]), "Annual benefit is visible before interaction: " + url);
      assert.ok(main.includes('aria-pressed="true"') && main.includes('aria-pressed="false"'), "Payment-frequency buttons expose their selected state: " + url);
      assert.ok(main.includes({he: "ללא התחייבות", fr: "Sans engagement", en: "No commitment"}[lang]), "Monthly offer has no minimum commitment: " + url);
      assert.doesNotMatch(main, /Engagement de 12 mois, dans les deux cas|A 12-month commitment with either option|התחייבות ל־12 חודשים בשתי האפשרויות/, "Monthly billing must not imply an annual commitment: " + url);
      if (lang === "fr") {
        const main = html.match(/<main[\s\S]*?<\/main>/)?.[0];
        assert.ok(
          main?.includes("Foody Kitchen") && !main.includes("Foody Cuisine"),
          `French kitchen branding is consistent: ${url}`,
        );
      }
    }
    if (
      path.startsWith("/solutions/") ||
      [
        "/sectors/chains",
        "/sectors/retail",
        "/sectors/food-beverage/restaurants",
      ].includes(path)
    ) {
      assert.ok(
        !html.includes('role="tablist"'),
        `No repeated homepage explorer on product pages: ${url}`,
      );
    }
    const pagePlan = {
      "/solutions/pos": "restaurant",
      "/sectors/food-beverage/restaurants": "restaurant",
      "/solutions/kitchen": "kitchen",
      "/solutions/online-ordering": "ordering",
    }[path];
    if (pagePlan) {
      assert.ok(
        html.includes(`href="/${lang}/pricing#plan-${pagePlan}"`),
        `Product links to its matching offer: ${url}`,
      );
      const sectionTitle = html.match(
        /class="solution-intro[^\"]*"[^>]*>\s*<h2>([\s\S]*?)<\/h2>/,
      )?.[1];
      const searchTitle = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
      assert.ok(
        sectionTitle && searchTitle && !searchTitle.includes(sectionTitle),
        `Product section uses editorial copy instead of its search title: ${url}`,
      );
    }
    if (path === "/solutions/kitchen-companion") {
      assert.ok(
        main.replace(/<[^>]*>/g, "").includes(
          {
            he: "כלול ללא תוספת תשלום ב־Foody Kitchen",
            fr: "Inclus sans supplément dans Foody Kitchen",
            en: "Included at no extra charge in Foody Kitchen",
          }[lang],
        ),
        `Dedicated companion page explains its included status: ${url}`,
      );
      assert.ok(
        html.includes("iPadOS 18") && html.includes("Siri"),
        `Siri compatibility is disclosed: ${url}`,
      );
      assert.ok(
        html.includes('data-experience="companion"'),
        `Kitchen day illustration: ${url}`,
      );
    }
    if (path === "/solutions/online-ordering") {
      assert.ok(main.split('class="solution-hero-visual"')[1]?.split("</section>")[0].includes('class="service-switch"'),
        "The order mode can be changed in the opening section: " + url);
      const software = schemas.find(schema => schema["@type"] === "SoftwareApplication");
      assert.equal(software?.url, `${canonicalBase}/${lang}/solutions/online-ordering`);
      assert.equal(software?.operatingSystem, "Web browser", `Standalone ordering does not require a native POS: ${url}`);
      assert.equal(software?.offers.price, 390);
      assert.equal(software?.offers.priceCurrency, "ILS");
      assert.equal(software?.offers.url, `${canonicalBase}/${lang}/pricing#plan-ordering`);
      assert.equal(software?.offers.priceSpecification.valueAddedTaxIncluded, false);
      assert.equal(schemas.find(schema => schema["@type"] === "FAQPage")?.mainEntity.length, 6, `Ordering has six localized buying answers: ${url}`);
      const compatibility = { he: "לקופה חיצונית", fr: "vers une caisse externe", en: "to a third-party POS" }[lang];
      assert.ok(main.includes(compatibility), `Third-party integration is qualified: ${url}`);
      assert.ok(main.includes(`href="/${lang}/help/delivery/zones-and-schedules"`), `Delivery proof uses the published procedure: ${url}`);
      assert.ok(!main.includes(`/help/settings/delivery-zones`), `Legacy alias is not used as a proof citation: ${url}`);
      assert.ok(
        html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].includes(navigationTitles.ordering),
        `Shared ordering page is named after its product: ${url}`,
      );
      assert.match(main.split("</section>")[0], { he: /גרסת התוכנה/, fr: /version logicielle/, en: /software version/ }[lang]);
      const inclusion = html.match(
        /<p\b[^>]*data-ordering-included[^>]*>([\s\S]*?)<\/p>/,
      )?.[1];
      assert.ok(
        inclusion?.includes(`href="/${lang}/sectors/food-beverage/restaurants"`),
        `Shared ordering page links back to the Restaurant offer: ${url}`,
      );
      const printingOption = html.match(
        /<aside\b[^>]*data-ordering-printing[^>]*>([\s\S]*?)<\/aside>/,
      )?.[1];
      assert.ok(
        printingOption?.includes({
          he: "תוספת בתשלום",
          fr: "Option payante",
          en: "Paid add-on",
        }[lang]),
        `Online kitchen printing is explicitly a paid add-on: ${url}`,
      );
      assert.ok(
        printingOption.includes(`href="/${lang}/contact"`),
        `Kitchen printing has a setup enquiry: ${url}`,
      );
    }
    if (path === "/sectors/retail") {
      assert.ok(main.includes('data-showcase="counter"') && main.includes('class="showcase-bill"'), `Shop sales example: ${url}`);
      assert.ok(!main.includes('class="restaurant-price"'), `Retail pricing is quoted separately: ${url}`);
    }
    if (path === "/sectors/food-beverage/restaurants") {
      assert.ok(main.includes('data-showcase="service"'), `Table service sample: ${url}`);
      for (const [id, destination] of [["table", "qr-ordering"], ["pass", "kitchen-display"], ["payment", "verifone"]]) {
        const step = main.split(`id="service-${id}"`)[1]?.split("</article>")[0] || "";
        assert.ok(step.includes("<img") && step.includes(`href="/${lang}/solutions/${destination}"`), `Service step shows the product: ${id} at ${url}`);
      }
      const table = main.split('id="service-table"')[1].split("</article>")[0];
      for (const device of ["pos", "guest"]) {
        const path = `/assets/product/table-service/${device}-${lang}.png`;
        assert.ok(table.includes(`src="${path}"`) && table.includes(`href="${path}"`), `Expandable table screen: ${path} at ${url}`);
      }
      assert.doesNotMatch(table, /features\/qr-|carousel-qr\.png/, `Show the live table, not QR setup or scanning: ${url}`);
      assert.ok(main.includes(`kitchen-displays/tickets-${lang}.webp`), `Localized kitchen display at ${url}`);
      assert.ok(main.includes('href="#opening"') && main.includes('id="opening"'), `Setup checklist: ${url}`);
      assert.ok(main.includes('id="story"') && main.includes(`href="/${lang}/about"`), `The restaurant landing page introduces the founders: ${url}`);
      const snippet = main.match(/<div class="restaurant-price">[\s\S]*?<\/div>/)?.[0] ?? "";
      assert.ok(snippet.includes("490") && snippet.includes("/pricing#setup-fees") && snippet.includes("/pricing#premium-support"), `Subscription, setup and support have distinct labels: ${url}`);
      const heroImage = main.match(/<img\b[^>]*src="[^"]*service-tel-aviv[^>]*>/)?.[0];
      assert.ok(heroImage, `Restaurant LCP image is discoverable in initial HTML: ${url}`);
      assert.match(heroImage, /fetchpriority="high"/i, `Restaurant LCP image has explicit network priority: ${url}`);
      assert.doesNotMatch(heroImage, /loading="lazy"/i, `Restaurant LCP image is not deferred: ${url}`);
      const heroPreload = [...html.matchAll(/<link\b[^>]*rel="preload"[^>]*as="image"[^>]*>/g)].find(match => match[0].includes("service-tel-aviv"))?.[0];
      assert.match(heroPreload || "", /fetchpriority="high"/i, `The responsive LCP preload has the same high priority: ${url}`);
      const category = { he: "קופה למסעדה", fr: "caisse restaurant", en: "restaurant POS" }[lang];
      const heading = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || "";
      assert.ok(heading.toLocaleLowerCase().includes(category.toLocaleLowerCase()), `Restaurant category is visible in the primary heading: ${url}`);
      assert.ok(html.match(/<title>([\s\S]*?)<\/title>/)?.[1].endsWith(" | Foody POS"), `Restaurant search title identifies Foody POS: ${url}`);
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
      const setupFaq = schemas.find((schema) => schema["@type"] === "FAQPage")?.mainEntity;
      assert.equal(setupFaq?.length, 6, `Restaurant buying FAQ includes on-site installation: ${url}`);
      if (lang === "he") assert.ok(setupFaq.some(question => question.name.includes("קופה לבית קפה")), "Hebrew FAQ covers counter and table service for cafés");
      const setupAnswer = setupFaq[5].acceptedAnswer.text;
      assert.match(setupAnswer, { fr: /formation.*incluses/, en: /training.*included/, he: /ההדרכה.*כלולות/ }[lang], "Setup and training are included in the FAQ: " + url);
      assert.doesNotMatch(setupAnswer, /1[ , ]?290|990/, "No retired fee in structured data: " + url);
      const software = schemas.find((schema) => schema["@type"] === "SoftwareApplication");
      assert.ok(software, `Restaurant product is described as software: ${url}`);
      assert.equal(software.offers.price, 490, `Approved Restaurant price: ${url}`);
      assert.equal(software.offers.priceCurrency, "ILS");
      assert.equal(software.offers.priceSpecification.valueAddedTaxIncluded, false);
      assert.equal(software.offers.priceSpecification.unitText, "month");
      assert.ok(software.offers.description.includes("490"));
      assert.ok(main.includes("490"), `Structured price is also visible: ${url}`);
      assert.ok(main.includes(`href="/${lang}/compare/tabit"`));
      assert.ok(main.includes(`href="/${lang}/help/orders/taking-an-order-pos"`));
      assert.ok(main.includes(`href="/${lang}/solutions/pos"`), `Restaurant content links directly to the POS product: ${url}`);
      for (const proof of ["/help/orders/taking-an-order-pos", "/help/tables-floors/floor-plans", "/help/orders/courses-and-kitchen-release", "/help/payments/pos-checkout", "/help/kitchen/data-and-sales-links"]) assert.ok(main.includes(`href="/${lang}${proof}"`), `Restaurant claim has a localized operational source: ${proof}/${url}`);
    }
    if (path === "/compare/tabit") {
      const demonstrations = main.match(/<section[^>]*data-comparison-examples[^>]*>([\s\S]*?)<\/section>/)?.[1];
      assert.ok(demonstrations, `Three concrete examples are server-rendered: ${url}`);
      assert.deepEqual([...demonstrations.matchAll(/<details[^>]*id="([^"]+)"/g)].map(match => match[1]), ["example-languages", "example-stock", "example-companion"]);
      assert.ok(demonstrations.includes({fr: "ne sont pas des captures", en: "not application screenshots", he: "אינם צילומי מסך"}[lang]), `Illustrations are clearly distinguished from application screenshots: ${url}`);
      const remainingStock = demonstrations.match(/<dd\b[^>]*\bdata-example-remaining(?:="[^"]*")?[^>]*>([\s\S]*?)<\/dd>/)?.[1];
      assert.equal(remainingStock, "10 kg", `Stock example has a readable starting state: ${url}`);
      const reasons = main.match(/<section[^>]*data-foody-reasons[^>]*>([\s\S]*?)<\/section>/)?.[1];
      assert.ok(reasons, `Concrete Foody buying reasons are visible: ${url}`);
      assert.equal((reasons.match(/<h3>/g) || []).length, 3, `Three substantiated Foody benefits: ${url}`);
      const moduleScope = main.match(/<p[^>]*data-kitchen-scope[^>]*>([\s\S]*?)<\/p>/)?.[1];
      for (const amount of ["690", "490", "390"]) assert.ok(moduleScope?.includes(amount), `Kitchen and Restaurant module prices remain distinct: ${amount}/${url}`);
      assert.ok(reasons.includes(`href="/${lang}/solutions/pos"`));
      assert.ok(reasons.includes(`href="/${lang}/help/kitchen/preparations"`));
      assert.ok(reasons.includes(`href="/${lang}/help/kitchen/daily-operations"`));
      const example = main.match(/<section[^>]*data-commission-example[^>]*>([\s\S]*?)<\/section>/)?.[1];
      assert.ok(example?.includes("900"), `Three-percent illustration has the correct arithmetic: ${url}`);
      assert.ok(example.includes({fr: "sans attribution à Tabit", en: "not attributed to Tabit", he: "ללא ייחוס ל־Tabit"}[lang]), `Illustrative commission is never represented as a verified competitor tariff: ${url}`);
      assert.ok(main.includes('<time dateTime="2026-11-01">'), `Explicit source review date: ${url}`);
      const expectedCapabilities = ["admin-languages", "pos-languages", "ingredient-depletion", "recipe-cost", "sales-forecast", "before-service", "during-service", "day-close", "supplier-discrepancies"];
      assert.deepEqual([...main.matchAll(/data-capability="([^"]+)"/g)].map(match => match[1]), expectedCapabilities, `Every reviewed functional comparison is rendered: ${url}`);
      assert.equal((main.match(/scope="row"/g) || []).length, 9, `Only the owner's stated native differences are compared: ${url}`);
      const table = main.match(/<table\b[\s\S]*?<\/table>/)?.[0];
      assert.equal((table.match(/class="comparison-present"/g) || []).length, 9, `Foody uses explicit Present statuses: ${url}`);
      assert.equal((table.match(/data-competitor-status="documented"/g) || []).length, 1, `Tabit forecasts are documented: ${url}`);
      assert.equal((table.match(/data-competitor-status="unconfirmed"/g) || []).length, 8, `Unverified absences remain unconfirmed: ${url}`);
      assert.ok(!table.includes('comparison-absent'), `No unverified absence is presented as fact: ${url}`);
      assert.ok(main.includes('https://tabit.cloud/il/'), `Israeli competitor scope is sourced: ${url}`);
      assert.ok(table.includes('>Tabit*</th>'), `Native scope note is attached once to the column heading: ${url}`);
      assert.ok(table.includes("Tabit-Bizz-overview"), `Documented competitor forecasts link to their actual source: ${url}`);
      assert.ok(table.includes('aria-describedby="comparison-assessment"'), `Status claims link to their assessment scope: ${url}`);
      const assessment = main.match(/<p[^>]*id="comparison-assessment"[^>]*>([\s\S]*?)<\/p>/)?.[1];
      assert.ok(assessment?.includes({fr: "sans confirmation indépendante", en: "without independent confirmation", he: "ללא אימות עצמאי"}[lang]), `Owner-reported absences are not represented as independently verified: ${url}`);
      const proofAnchors = [...table.matchAll(/<a\b([^>]*)>/g)].map(match => match[1]).filter(attributes => /class="[^"]*\bcomparison-source\b[^"]*"/.test(attributes) && /href="\//.test(attributes));
      assert.equal(proofAnchors.length, 9, `Each Foody capability has a public proof link: ${url}`);
      assert.ok(proofAnchors.every(attributes => attributes.includes('aria-label="')), `Compact proof links retain feature-specific accessible names: ${url}`);
      const proofLinks = new Set(proofAnchors.map(attributes => attributes.match(/href="([^"]+)"/)?.[1]).filter(href => href?.startsWith('/')));
      for (const href of proofLinks) assert.equal((await fetch(base + href)).status, 200, `Functional evidence resolves: ${href}`);
      assert.ok(main.includes('href="https://support-us.tabit.cloud/hc/en-us/articles/12570827573266-Overview-of-Tabit-s-Integrations"'), `Third-party integration scope is sourced: ${url}`);
      assert.ok(main.includes('role="region"'), `Scrollable comparison is keyboard accessible: ${url}`);
      assert.ok(main.includes(`href="/${lang}/pricing"`));
      for (const guide of ["orders/taking-an-order-pos", "tables-floors/floor-plans"]) {
        assert.equal((await fetch(`${base}/${lang}/help/${guide}`)).status, 200, `Published product evidence: ${lang}/${guide}`);
      }
    }
    const contextualRoutes = {
      "": ["/solutions/kitchen"],
      "/sectors/food-beverage/restaurants": [
        "/solutions/online-ordering",
        "/solutions/kitchen",
        "/solutions/kitchen-companion",
      ],
      "/solutions/kitchen": ["/solutions/kitchen-companion"],
      "/solutions/kitchen-companion": ["/solutions/kitchen"],
    }[path];
    for (const route of contextualRoutes || []) {
      assert.ok(
        mentions.some(([, href]) => href === `/${lang}${route}`),
        `Contextual inclusion links to its product or plan: ${route} from ${url}`,
      );
    }
    if (path === "" || path === "/sectors/food-beverage/restaurants") {
      for (const target of ["verifone", "equipment"]) assert.ok(main.includes(`href="/${lang}/solutions/${target}"`), `Equipment link retained: ${url}`);
      assert.doesNotMatch(main, /victa-(?:portable|mini)-v2.webp|star-mc-print3.webp|epson-tm-u220ii.webp|cloud-map/, `Product story leads the page: ${url}`);
    }
    if (path === "/solutions/equipment" || path === "/solutions/verifone") {
      const photo = path.endsWith("equipment") ? "ticket-au-passe" : "paiement-terrasse";
      assert.ok(main.includes(`${photo}.webp`) && main.includes('id="models"'), `Device use and model specifications: ${url}`);
    }
    if (path === "/solutions/equipment") {
      assert.ok(
        html.includes("epson-tm-u220ii.webp") &&
          html.includes("star-mc-print3.webp"),
        `Both printer families shown: ${url}`,
      );
      assert.ok(
        html.includes("Server Direct Print"),
        `Printer compatibility is disclosed: ${url}`,
      );
    }
    checked++;
  }
  assert.deepEqual(linkedProducts, new Set(commercialPaths), `Existing content links to all new product pages: ${lang}`);
}
for (const path of [
  "/he/help",
  "/fr/help/kitchen/food-cost",
  "/en/help/kitchen/daily-operations",
  ...["he", "fr", "en"].flatMap(lang => ["/" + lang + "/privacy", "/" + lang + "/terms"]),
]) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  checkMetaPixel(response, html, base + path);
  if (/\/(terms|privacy)$/.test(path)) {
    const lang = path.split("/")[1];
    assert.ok(html.includes('class="legal-page" lang="' + lang + '" dir="' + (lang === "he" ? "rtl" : "ltr") + '"'), "Translated policy: " + path);
    assert.equal((html.match(/<main[\s\S]*?<\/main>/)?.[0].match(/<h2>/g) ?? []).length, path.endsWith("/terms") ? 13 : 10, "All legal sections present: " + path);
  }
  if (path === "/he/privacy") {
    assert.ok(html.includes("Meta (Facebook) Pixel"), "Privacy policy discloses Meta tracking");
    assert.ok(!html.includes("We do not use third-party advertising trackers"));
  }
  assert.ok(
    html.includes(`rel="canonical" href="${canonicalBase}${path}"`),
    `Supporting page canonical: ${path}`,
  );
  assert.ok(
    html.includes('id="main-content"'),
    `Supporting page skip target: ${path}`,
  );
  checked++;
}
const root = await fetch(base, { redirect: "manual" });
assert.equal(root.status, 302);
assert.equal(new URL(root.headers.get("location"), base).pathname, "/he");
for (const cookie of ["", "foody-locale=unknown"]) {
  const legacy = await fetch(base + "/support", { redirect: "manual", headers: { cookie } });
  assert.equal(legacy.status, 302);
  assert.equal(new URL(legacy.headers.get("location"), base).pathname, "/he/help");
}
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
for (const path of paths)
  assert.ok(
    sitemap.includes(`${canonicalBase}/he${path}</loc>`),
    `Sitemap entry: ${path}`,
  );
assert.ok(sitemap.includes("/he/help/kitchen/food-cost"));
const datedEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => ({ url: match[1].match(/<loc>(.*?)<\/loc>/)?.[1], date: match[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1] })).filter(entry => entry.date);
const reviewedDates = {};
for (const lang of ["he", "fr", "en"]) {
  for (const path of [...discoveryPaths, foodPath, "/tools/food-cost-calculator", "/tools/supplier-variance-calculator", "/compare/tabit", "/guides/restaurant-pos-israel"]) {
    reviewedDates[`${canonicalBase}/${lang}${path}`] = "2026-12-14";
  }
  for (const path of ["/about", "/solutions/verifone", "/solutions/equipment", "/sectors/retail"]) {
    reviewedDates[`${canonicalBase}/${lang}${path}`] = "2026-12-15";
  }
  for (const path of ["", "/pricing", "/sectors/food-beverage/restaurants", "/solutions/pos", "/solutions/kitchen", "/solutions/online-ordering", "/tools/food-cost-calculator", servicePath("coffee-shop")]) {
    reviewedDates[`${canonicalBase}/${lang}${path}`] = "2026-12-16";
  }
  for (const path of [...commercialPaths, foodPath, foodPath + "/restaurants"]) {
    reviewedDates[`${canonicalBase}/${lang}${path}`] = "2026-12-17";
  }
}
assert.equal(datedEntries.length, Object.keys(reviewedDates).length);
for (const entry of datedEntries) assert.equal(entry.date, reviewedDates[entry.url], `Reviewed editorial modification date: ${entry.url}`);
const robots = await (await fetch(base + "/robots.txt")).text();
assert.ok(robots.includes(`${canonicalBase}/sitemap.xml`));
for (const file of ["food-cost-en.png", "stock-workspace-en.png", "supplier-receive-en.png", "kitchen-en.png", "food-cost-fr.png", "food-cost-he-dark.png", "kitchen-fr.png", "kitchen-he-dark.png"]) {
  const response = await fetch(`${base}/assets/product/${file}`);
  assert.equal(response.status, 200, `Product capture available: ${file}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.deepEqual(bytes.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), `Product capture PNG: ${file}`);
}
assert.equal((await fetch(base + "/he/solutions/not-a-product")).status, 404);
assert.equal(
  (await fetch(base + "/he/sectors/beauty", { redirect: "manual" })).status,
  308,
);
for (const [lang, content] of Object.entries(social)) {
  const image = await fetch(base + getShareCard(lang, "", content.title).image);
  assert.equal(image.status, 200, `Sharing image exists: ${lang}`);
  assert.ok(image.headers.get("content-type")?.includes("image/jpeg"));
  const bytes = Buffer.from(await image.arrayBuffer());
  assert.ok(bytes.length <= 300_000);
  const { format, width, height } = await sharp(bytes).metadata();
  assert.deepEqual([format, width, height], ["jpeg", 1200, 630]);
}
// Preview consumers must receive complete sharing metadata in HTML, without executing JavaScript.
for (const userAgent of ["WhatsApp", "facebookexternalhit/1.1", "Twitterbot/1.0"]) {
  for (const pathname of ["/he", "/fr", "/en", "/he/sectors/food-beverage/restaurants", "/fr/demos/kitchen", "/he/tools/food-cost-calculator", "/en/solutions/online-ordering"]) {
    const response = await fetch(base+pathname,{headers:{"User-Agent":userAgent}});
    assert.equal(response.status,200, `Preview consumer can fetch page: ${userAgent} ${pathname}`);
    const html=await response.text(),head=html.slice(0,html.indexOf("</head>"));
    for (const field of ["og:title","og:description","og:url","og:image","og:image:type","og:image:alt"]) assert.ok(head.includes(`property="${field}"`), `Sharing metadata in head: ${userAgent} ${pathname} ${field}`);
    assert.ok(head.includes('/assets/sharing/'), `Resource image served to preview consumer: ${userAgent} ${pathname}`);
  }
}
const proofPages = [...helpReferences.values()];
for (let index = 0; index < proofPages.length; index += 4) await Promise.all(proofPages.slice(index, index + 4).map(async reference => {
  const response = await fetch(base + reference.pathname, { redirect: "manual", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, `Published help citation returns directly: ${reference.pathname}`);
  const html = await response.text();
  assert.ok(html.includes(`rel="canonical" href="${canonicalBase}${reference.canonicalPath}"`), `Citation retains the actual published source: ${reference.pathname}`);
  assert.match(html, /<h1\b/, `Citation renders an article or help index: ${reference.pathname}`);
  for (const fragment of reference.fragments) {
    const attribute = fragment.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    assert.ok(html.includes(`id="${attribute}"`), `Citation anchor exists: ${reference.pathname}#${fragment}`);
  }
}));
for (const lang of ["he", "fr", "en"]) {
  const response = await fetch(`${base}/${lang}/help/settings/delivery-zones`, { redirect: "manual" });
  assert.equal(response.status, 308, `Already shared delivery links are retained: ${lang}`);
  const target = new URL(response.headers.get("location"), base);
  assert.equal(target.origin, new URL(base).origin);
  assert.equal(target.pathname, `/${lang}/help/delivery/zones-and-schedules`);
}
console.log(
  `Marketing checks passed: ${checked} localized pages, ${proofPages.length} help destinations, canonicals, hreflang, RTL, headings, security headers, sitemap, redirects, 404 and social card.`,
);
