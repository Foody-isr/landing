# Foody Landing

Next.js marketing site for Foody in Israel. Hebrew is the default acquisition language; English and French have complete commercial pages. This repository is independent from the API, guest ordering website and administration apps.

## Development and validation

```sh
npm ci
npm run dev
```

The local site runs on port 3001. The existing contact endpoint is `POST /api/v1/public/contact`; development uses `http://localhost:8080` unless `NEXT_PUBLIC_API_URL` is configured. Production defaults to `https://api.foody-pos.co.il`. The form expects an HTTP success response and `{ "ok": true }`; rejected, malformed or timed-out requests show an error and retain the form values. Do not submit test leads to the production API.

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run start
# In another terminal, with the server running:
npm run test:marketing
```

`MARKETING_BASE_URL` changes the smoke-test target. `NEXT_PUBLIC_SITE_URL` controls canonical URLs (default `https://foody-pos.co.il`). No deployment or environment changes are needed to preview locally. After moving route files, `npx next typegen` regenerates Next's route types. Do not run a production build and the development server against the same `.next` directory concurrently.

## Demo requests and language selection

Every module and bundle on Pricing links to a localized contact form with an
offer ID. Visitors may change the selection or ask for advice. The form requires
a name, business and phone number. Email, sector and volume are optional.
All three modules and both bundles include setup and training for new subscriptions.
The monthly option links to the cancellation notice in the terms. Optional premium
support, custom menu design, hardware, integrations and payment services remain separate.

Publish the compatible contact API before enabling the new form. A request
with no email requires server support for callbacks. The contact alert includes
the offer and language. They stay out of measurement events. Keep the website
and API public help corpus on the same reviewed release.

## Advertising measurement

Production builds include Meta Pixel `1059276727609296` on every landing route and language. `src/components/MetaPixel.tsx` initializes it after hydration and sends `PageView` with `trackSingle` for the initial page and subsequent pathname changes, including browser back/forward. This supports repeated page views for this Pixel; global `track` deduplicates them. Meta's automatic history tracking is disabled to prevent duplicate events. A direct `noscript` image covers visits without JavaScript. `next dev` does not load the Pixel; local production previews do.

`src/lib/marketing/measurement.ts` captures finite acquisition categories in tab-scoped session storage. Only after the public contact API returns HTTP success and `{ "ok": true }`, the form emits Meta `Lead` and a `foody_demo_submitted` data-layer event, with form language, entry language, source and channel categories. It never accepts form values, arbitrary URLs, UTM text or click identifiers as event parameters. Attribution is indicative, can be lost when referrers/storage are blocked, and is not a server-side lead ledger. Analytics failures cannot invalidate the confirmed form receipt. Google Analytics is configured separately through the consent-aware integration below. Run `npm run test:analytics` for attribution and privacy regression checks.

The CSP permits the Meta script/configuration origin (`connect.facebook.net`) and event endpoint (`www.facebook.com`); other security directives remain in place. The privacy page discloses this marketing-site tracking. When testing a production preview in an automated browser, intercept Meta requests to avoid sending synthetic visits to the live Pixel.

## Content and routes

The independent public supplier worksheet lives at
`/{he,fr,en}/tools/supplier-variance-calculator`. It is linked from Kitchen, the
inventory guide and the footer, with its own localized metadata, sharing images
and sitemap entries. Three fictional cases show agreed price, delivery-note
quantity, a separate physical receiving check and the invoice. Editable values
update the illustrative documents and the signed reconciliation locally; no
document is uploaded, no invoice analysed and no restaurant record accessed.
The common-unit calculation excludes VAT and requires prior pack conversion.
Line amounts are rounded to agorot, then decomposed into price and quantity
differences that sum exactly to billed amount minus received value at the agreed
price. Favourable differences stay signed, including offsetting components.
The first fictional case uses salmon at an applicable agreed price of 70 ILS/kg
and an invoiced price of 100 ILS/kg: 300 ILS to review for 10 kg. The page explains
customer-specific price lists and agreement validity without claiming all Israeli
restaurants have annual contracts. Its external invoice-mismatch statistic links
to the vendor's primary report and distinguishes platform data from an Israel
estimate or proof of error. The unsupported “three restaurants in four” claim is
not published.
The result is an amount to review, never a promised saving or automatic credit.
The print view retains the fictional labels and current values. All three static
worked examples, formulas, limits, validation messages and source links are
available in French, Hebrew and English. The existing food-cost worksheet is a
separate route and its calculations are unchanged. Run
`npm run test:supplier-variance` for arithmetic and reconciliation regressions.
Exact marketing-only support impact is recorded in
`docs/help/reviews/supplier-variance-calculator.json`; existing operational
articles and the support corpus are retained.

- `src/lib/marketing/content.ts`: Hebrew, French and English homepage, pricing, demo and contact copy.
- `src/lib/marketing/pricing.ts`: approved public launch prices and localized plan, setup, payment and cancellation details.
- `src/lib/marketing/solutions.ts`: editorial content for restaurants, chains, retail, POS, kitchen, online orders, payments and Verifone.
- `src/lib/marketing/ecosystem.ts`: cloud, Star/Epson, table service, companion and Siri content.
- `src/components/marketing/ServiceShowcase.tsx` shows the retail and table service examples separately from demo Kitchen captures. English inventory and food cost views use English captures of isolated Admin test scenarios. No payment, order or data request is sent.
- `src/components/marketing/Experience.tsx`: distinct illustrations for each product; interactive examples only, with no live operations.
- `src/lib/marketing/ui.ts`: navigation labels and shared route map.
- `src/components/marketing/`: reusable product illustrations, page sections, accessible tabs and contact form.
- `src/lib/seo.ts`: localized metadata, canonical URLs and language alternates.
- `src/lib/marketing/acquisition.ts`: FR/HE/EN restaurant, kitchen and ordering workflows linked to reviewed help.
- `src/lib/marketing/buying-guide.ts`: the Israel restaurant-POS buying guide; price calculations use the shared rate grid.
- `src/components/marketing/ProductScreenshots.tsx`: real Admin test captures with synthetic data; provenance in `docs/marketing/israel-growth/product-evidence.md`.
- `src/app/[lang]/layout.tsx`: the root document. Language and RTL are rendered on the server, without waiting for JavaScript.
- `src/content/help/`: existing help articles. Their URLs and content are retained, with resource-specific metadata; untranslated article fallbacks canonicalize to their original English version.

Commercial pages are rendered statically. New products belong under `/[lang]/solutions/[slug]`; sector pages preserve existing URLs. Previously empty beauty/services routes redirect permanently to the general business offering. The full-screen intro and unused older landing components were retired. Historical public assets and help content remain available.

The existing Restaurant sector page is the commercial destination for restaurant-POS
searches, including Hebrew `קופה למסעדה` and `קופות למסעדות`. Its localized title,
primary heading and opening describe table service, devices and the included ordering
offer. Homepage category cards and both restaurant guides link to that same page;
no keyword-variant URL is created. Order, table, checkout and recipe-mapping claims
link to the published help corpus. The shared price grid includes setup and training for all three modules.
The kitchen display belongs to the separate Kitchen offer. `audit:discovery` checks Restaurant among 24 localized
priority targets. These HTTP and content checks do not establish Google indexing,
organic position or LLM recommendation gains. Editorial impact evidence is recorded
in `docs/help/reviews/restaurant-search-intent.json`.

The 2 November organic-search update makes Israel explicit in the visible home
and Restaurant headings in all three languages. The home hero now links directly
to the existing Restaurant destination. Its buying FAQ describes on-site setup
and training included with each module and separate hardware and
payment costs. No customer testimonial or ranking gain is fabricated.
Only these six updated URLs receive a fixed, reviewed `lastmod` date in the
sitemap. Do not replace it with build time or date untouched guides. Update this
small date map after a significant change to those pages, and extend it only
when another page receives a documented main-content review. Google's date hint
does not guarantee a crawl or position; existing URLs, alternates and help dates
remain intact. Exact support impact is in
`docs/help/reviews/organic-search-core-pages.json`.

The Restaurant hero photograph uses explicit high fetch priority on both the image
and Next's responsive preload. This addresses the missing-priority insight from a
1 November 2026 mobile PageSpeed run (79 performance, 5.1 s simulated LCP). Only
this measured LCP image receives the additional hint; dimensions, responsive sizes,
content, analytics and other image loading policies are retained. The marketing
smoke verifies server-rendered discovery, matching high-priority preload and absence
of lazy loading. A laboratory measurement does not establish field Core Web Vitals
or a Google ranking improvement. Exact editorial/no-procedure-impact evidence is
in `docs/help/reviews/restaurant-hero-priority.json`.

The existing Pricing, Kitchen, inventory guide and food-cost calculator pages answer
distinct Hebrew searches for restaurant POS prices, kitchen software, ingredient
inventory and food cost. French and English carry the same scope explanations.
Pricing answers use the shared approved rates and include setup and training
with every new subscription. Hardware is priced separately. Kitchen
answers distinguish order displays, configured recipe consumption, supplier receipts
and standalone versus combined offers, with direct links to their procedures.
Kitchen's structured software offer describes the same visible standalone plan
and its VAT-exclusive monthly rate, using the existing POS/Restaurant/Online pattern.
The inventory guide links its purchasing scope to pricing; the free calculator
distinguishes a recipe estimate from actual restaurant consumption. No new keyword
URLs, operational capability, rate or calculator behavior is introduced. The adjacent
HTTP smoke checks visible text, structured offers, examples and localized evidence
links. Search Console inspections and indexing requests remain separate observations;
neither HTTP success nor these editorial changes establish a ranking gain.

The delivery section describes dispatch and route planning with Google Maps.

## Design and editorial decisions

The homepage leads with the founders’ message and keeps Foody POS and Israel in the visible H1. HomeScenes cycles vertically every five seconds while in view. Four pagination dots select the corresponding photographs. Keyboard focus pauses rotation. Arrow keys and horizontal swipes browse the photos, including in Hebrew. Reduced motion disables automatic rotation and transitions. The page keeps the request for a demo and a direct link to the founders’ story beside the photographs.

The localized WebP files in public/assets/marketing/service show the Foody Restaurant register alongside a Verifone Victa Mini on its round pedestal, a server taking an order with the payment action available on a Verifone Victa Portable, kitchen order tickets and the Online menu. The tablet and handheld show the tablet and compact layouts of Foody POS captured with Flutter fixtures. Localized interfaces are rendered into illustrative restaurant scenes using synthetic data from the Foody demos and the localized kitchen-displays/tickets examples. These images illustrate use cases and do not identify clients or founders. The change adds no restaurant workflow, data collection or payment action. Help procedures for restaurant operations remain unchanged.

The homepage uses the full Foody POS name in its localized search title, primary
heading, introduction and Organization entity, consistently with the existing
WebSite name and official publisher page. Its restaurant category and Israeli
service context stay explicit; the retail link follows the three module prices. Apple's verified iPad listing (6758894756) links to this domain;
the publisher page links back and the POS SoftwareApplication identifies that
same listing. The app is not an unrelated business profile or an Android download.
These identity signals address the observed homonym confusion without asserting
a Google position, Knowledge Panel, review rating or recommendation gain. The
unchanged approved logo, sharing images, locale URLs, prices, procedures and
analytics remain authoritative. Exact editorial impact evidence is recorded in
`docs/help/reviews/official-brand-home.json`.

Square-inspired navigation by business and product, large merchant photography, real hardware images, specific use cases and a consistent demo CTA. Use white, black and neutral greys for site surfaces, controls and text. Keep the original colors in photography and application screenshots. Heebo serves Hebrew. DM Sans serves French and English. Both are self-hosted with their OFL licenses.

The official Verifone partner/reseller status is supplied by Foody's owner in the redesign brief. No external certification, customer endorsement, revenue statistic, testimonial or guaranteed saving is invented. Software capabilities were checked against the workspace's payment resolver and kitchen/help implementation. Illustrative product panels are labelled as sample data; they are not screenshots or customer performance claims. Food cost examples exclude VAT consistently and do not present ingredient margin as net profit.

The public price grid is defined in `src/lib/marketing/offer-grid.json` and overridden by the published API catalogue on Pricing. The Monthly/Annual selector compares monthly billing with no minimum term against twelve months paid upfront. Monthly cards explicitly say No commitment and do not display a twelve-month total as an amount owed. Annual payment is upfront for 12 months at the price of 11; it displays the full yearly amount and the exact saving against twelve monthly payments. `src/lib/marketing/pricing-billing.ts` performs integer-agorot calculations from the current catalogue, without applying the rounded 8.33% label as a formula. Setup and training are included for both billing periods. Additional licences, optional services, hardware and payments remain separately priced. Existing accepted contracts are unchanged. The API billing policy provides the same rule to Landing, new Backoffice quotes and new sandbox onboarding offers. Existing contracts and negotiated amounts retain their snapshots. Commercial documents are available to superadmins in production; live subscription charging is not activated. Run `npm run test:pricing-billing` for the calculation checks; confirm the commercial terms and coordinate the help corpus before publication.

The pricing page presents three independent modules per establishment: Foody Restaurant for POS and table service, Foody Online for a branded ordering site, and Foody Kitchen for recipes, costs, stock, suppliers and prep. Companion is included in Kitchen. Each module can be purchased on its own or combined with the others. Connecting an external POS or website requires a compatibility check and a quote.

The shared menu in `src/lib/marketing/navigation.ts` separates business types from four product families (payments, customers, kitchen and inventory, staff). Every Products entry opens a commercial page. Feature copy and screen references live in `src/lib/marketing/product-pages.ts`. Help articles and calculators keep their URLs under Resources and Support. The food-service overview and restaurant page have local navigation. Compatible iPad and Android devices appear under Hardware. The footer and pricing cards retain the three offers Foody Restaurant, Foody Online and Foody Kitchen in pricing order. POS is included in Restaurant and Companion in Kitchen. The POS feature page links to the Restaurant pricing card. The three cards link to their product pages, and Foody Online keeps its shared URL at `/solutions/online-ordering`.

The current Restaurant offer covers two active registers. Employees sign in with their personal accounts and may share an active register. Additional active registers cost 149 ILS per month excluding VAT. Older named-user agreements keep their own conditions. The page describes the included setup and training for each module. Its hardware and payments section distinguishes the Victa purchase, monthly physical EMV service, virtual terminal activation and monthly allowance, and 3D Secure when enabled. Card processing fees depend on the acquiring agreement.

The online-ordering page covers same-day pickup/delivery and batch preorders with an ordering window, cutoff and fulfilment date. The weekly Sunday-to-Wednesday/Friday example is illustrative, not a fixed product schedule. Preparation quantities, portions and customer packing belong to this order-fulfilment workflow. Kitchen ticket printing is explicitly a paid add-on, with hardware and configuration quoted separately and compatibility checked; no unapproved amount or recurring billing period is implied. The standard preparation step uses a kitchen icon, with printing presented separately. Order fulfilment includes delivery management, distinct from external courier charges. The initial Restaurant offer counts active devices. The standalone Online module uses the reviewed 390 ILS monthly price and one canonical ordering page per locale.

Product section headings use concise editorial copy separate from search titles via `sectionTitle`. Search titles retain local product terms and Israel where relevant. Avoid em dashes in commercial copy; write natural sentences instead of combining a product name with an SEO keyword list.

Verifone, PayPlus and SUMIT integrations are presented with market/contract qualifications; Stancer is restricted to its supported markets. Hardware availability and processor compatibility are qualified beside the products. Legal pages retain their explicit English language/direction and metadata.

## Asset provenance

- `paiement-terrasse.webp` and `ticket-au-passe.webp` are AI-generated editorial illustrations of a payment and a kitchen pass. They do not represent identified customers, a specific certified device or an endorsement.
- `cafe-israel.webp`, `kitchen-israel.webp`, `retail-israel.webp`: original AI-generated lifestyle illustrations created for this redesign. These do not depict identified Foody customers or testimonials.
- `victa-portable-v2.webp`: optimized manufacturer asset from [Verifone Victa family](https://www.verifone.com/fr-fr/verifone-victa), source `https://cdn.prod.website-files.com/69dff366f2242bfb12942d5a/69dff366f2242bfb12943c29_Rectangle%204.avif`.
- `victa-mini-v2.webp`: optimized manufacturer asset from the same family page, source `https://cdn.prod.website-files.com/69dff366f2242bfb12942d5a/6aac33796034f3715a4064d4_ID%20Render_Victa%20Mini_r0035_1024x1024_300dpi%20(1).png`.
- Hardware copy checked against [Victa Portable](https://www.verifone.com/hardware-product/verifone-victa-portable) and [Victa Mini](https://www.verifone.com/hardware-product/verifone-victa-mini). No speculative PCI version, biometric availability, Israeli certification or universal processor compatibility is claimed.
- Integration references: [PayPlus](https://www.payplus.co.il/), [SUMIT](https://www.sumit.co.il/), [Stancer](https://www.stancer.com/), and the Foody server's existing provider integrations.
- `social-card-{fr,he,en}-v1.png`: localized sharing cards generated with `npm run social:generate`, using the approved C2 symbol/wordmark and bundled Manrope/Heebo fonts. Logo and headlines stay inside the central 630 px square of the 1200 × 630 image for centered compact crops. `src/lib/marketing/social.json` supplies the image copy and concise homepage Open Graph/Twitter titles and descriptions; search titles remain separate. Supporting and product pages retain their own search titles and receive resource-specific sharing imagery. `scripts/social-fonts.conf` makes text rendering independent of system fonts. Versioned filenames distinguish the new cards from cached previews; the historical `social-card.png` is retained for existing references. Actual messaging-app layouts and cache refresh timing remain platform-controlled.
- Every public page, including help, uses the shared `Navbar` with the black `FoodyLogo`, localized menus, account, support and language controls. The navigation pairs a 22 px symbol and a 60 px wordmark with a 6 px gap. The artwork stays left-to-right while the link follows the page direction. The footer uses the standard black lockup. The desktop navigation opens full-width sections on hover, click or keyboard activation. On small screens, the menu shows one level at a time with a back arrow, persistent language selector, pricing and demo links. Escape steps back, and reduced motion disables transitions. The product demo UI uses monochrome marks. The browser favicon uses the monochrome C2 symbol: black in light mode and white in dark mode, with a black-on-white PNG fallback. Its versioned URL refreshes cached favicons. Application icons and independent campaign artwork keep their original colors. Landing sharing cards use the black symbol to continue the site’s monochrome identity. The sharing-card generator consumes `public/assets/brand/foody-symbol-black.svg`, copied from the approved black-symbol master. Masters, export commands, archived originals and usage rules: `../brand/foody/identity/v1/README.md`. Device photographs retain the manufacturer's own example currency and interface.

Never commit/push or deploy production without the authorization required by the workspace `AGENTS.md`.

## Israel search growth follow-up

See [the December Israel search and AI measurement plan](docs/marketing/israel-growth/release-checks-2026-12-16.md). The homepage targets restaurant management. The restaurant sector page targets restaurant POS. Its subscription and the tablet page share one `#restaurant-software` identifier while retaining distinct canonical URLs. The retired `/support` route respects the selected language, defaulting to Hebrew. Locale-prefixed support links redirect permanently to the corresponding help centre.

The buying guide lives at `/{he,fr,en}/guides/restaurant-pos-israel` and is linked from the three relevant product pages, the footer and sitemap. Public identity consistently distinguishes Foody POS, the restaurant software, while preserving the Foody brand. `npm run audit:discovery -- --output <file.json>` checks direct HTTP accessibility, metadata, language alternates, robots and sitemap; it does not establish search-engine indexing. Search Console verification, Bing access, local business eligibility, external corrections and the measurement protocol are tracked in `docs/marketing/israel-growth/README.md`.

The companion guide `/{he,fr,en}/guides/restaurant-inventory-israel` explains ingredient inventory, recipes, counts, supplier receipts and food cost with a synthetic reconciliation example. Restaurant, Kitchen, comparison and calculator pages link to it within their main content. The discovery audit verifies same-language contextual incoming links for the priority acquisition resources. See `docs/marketing/inventory-guide.md` for the evidence and limits.

The existing POS page includes the reviewed order → kitchen → payment journey, five localized buying questions and software metadata for the Restaurant module’s 490 ILS monthly offer. It cross-links with Restaurant without duplicating a new iPad acquisition URL and is included among discovery priorities. See `docs/marketing/pos-acquisition-evidence.md`.

Foody Online has matching browser-software metadata, standalone pricing and qualified zero-commission answers. Marketing proof links are checked against the published help corpus and fetched during `test:marketing`; `test:marketing-links` covers invalid paths, language mistakes and English fallbacks. The former delivery-guide URL redirects permanently to the published procedure in each locale. Discovery now checks 21 priority targets across the same 36 pages. See `docs/marketing/ordering-evidence-links.md`.

## Cloud, equipment and companion update

The homepage uses the cloud ecosystem diagram in place of the general three-tab explorer, plus a compact order → payment → receipt sequence inside the existing Verifone section. Full table-service interactions remain on the dedicated pages. Product pages use their own visual: table-service flow, retail basket, branch production plans, cloud map, recipe cost, guest-ordering phone, payment flow, printer gallery or kitchen-day companion. The new `/solutions/equipment` and `/solutions/kitchen-companion` routes are localized, linked from navigation and included in the sitemap.

Foody's owner supplied the Star Micronics/Epson partner and integrator status and the official Foody app on Victa Portable positioning. The native Victa printer integration, Epson routing documentation and iPad kitchen companion/App Intents were checked in the workspace. Siri is presented for activated, authorized iPads running iPadOS 18 or later; examples do not imply Siri support on Android or a live microphone on the website. Cloud services and connected payments require Internet access.

- `epson-tm-u220ii.webp`: manufacturer image from [Epson TM-U220IIB](https://www.epson.eu/en_EU/products/printers/pos-printers/pos-printers/pc-pos-printers/epson-tm-u220iib-(101b0):-usb,-ps,-ne-sensor,-ecw/p/52044), source `https://i8.amplience.net/i/epsonemear/no_6_type-b_nowindow-black-receipt-_main?w=1200&fmt=png`.
- `star-mc-print3.webp`: manufacturer image from [Star mC-Print3](https://starmicronics.com/product/mc-print3-pos-receipt-printer-retail-kitchen-online-ordering/), source `https://starmicronics.com/wp-content/uploads/2022/01/mC-Print3-1-800x800.jpg.webp`.

Epson is positioned for professional and fine-dining kitchens in Israel. No unsupported claim of exclusive design for Michelin-starred restaurants, endorsement or first Israeli availability is made. Direct cloud printing is qualified: compatible intelligent Epson variant or gateway required. Manufacturer images retain their own example tickets and screens.

## Help center and documentation assistant

Public help lives at `/fr/help`, `/he/help` and `/en/help`. The authored feature
catalogue renders all three languages, while internal procedures stay outside the
public corpus. Full-text search and the API support assistant use the same release.
The help hub renders localized summaries first. The initial search focus
fetches a static language-specific word index from /[lang]/help/search-index.json.
Queries stay in the browser. Guides with five or more main sections include
a linked outline, preserving the original published anchors.
The API owns AI credentials and private Redis; Landing has no AI provider secret.
Canonical browsers call `/api/v1/public/support/chat` on the runtime-selected API;
preview questions proxy to development with a shared egress quota.

Run `npm run render:help`, `npm run check:help`, `npm run test:help`, lint, TypeScript
and build. See [maintenance and CI rules](docs/help/MAINTENANCE.md), the full
[inventory](docs/help/inventory.json) and [French inventory index](docs/help/INVENTAIRE.fr.md).

## Food-service directories and free calculators

The trilingual `/{he,fr,en}/sectors/food-beverage` directory links to the restaurant offer and four service types. Edit the URL lists in `src/lib/marketing/discovery.ts` and the restaurant workflows in `service-copy.ts`. The links to software, setup and premium support point directly to the current pricing page. The generated editorial illustrations represent service situations, not endorsements or customers. The site self-hosts the Latin and Hebrew subsets of DM Sans and Heebo with OFL licences. The variable fonts share one type scale across public pages. The original TTF sources remain available to the approved social image renderer.

The public `/{he,fr,en}/tools` directory groups six individually linked worksheets into four tasks in `src/lib/marketing/calculator-groups.ts`. Recipe and dish margin share portion cost and selling price. Delivery margin and commission comparison share the average basket, rate and volume. Inputs stay in memory while navigating within the localized tools layout and are cleared on reload. Kitchen also links to supplier variance. Pricing links to the first-year POS estimate, which starts with the current monthly Restaurant offer and includes setup. A separate quote mode accepts external costs. All six original worksheet paths remain in the sitemap and the collection markup. The models use agorot and basis points, with per-order rounding for commissions. Run `npm run test:worksheets` to validate the examples and boundary conditions.

After building, run `npm run test:marketing` against the local preview and set `DISCOVERY_BASE_URL` to that preview for `npm run audit:discovery`. The checks cover rendered content, internal links, alternates, structured data and sitemap inclusion. Published indexing and citations must be evaluated separately.

## Verified visibility resources and GA4

The recipe worksheet at `/{he,fr,en}/tools/food-cost-calculator` runs locally in the visitor’s browser. It handles grams, millilitres, pieces and usable yield, uses prices excluding VAT and distinguishes ingredient margin from net profit. It neither saves nor submits recipe inputs. `npm run test:food-cost` verifies unit conversions, arithmetic and invalid inputs. Its formulas and worked example are readable without JavaScript.

`/{he,fr,en}/demos/kitchen` presents three documented workflows with actual, dated synthetic Admin captures and separately labelled worked examples. `/{he,fr,en}/about` identifies the official Foody POS website and the owner-approved professional phone, email, service area and contact hours. The private Google verification address is never public. Product claims and Tabit sources are reviewed in `docs/marketing/verified-visibility-tools.md`.

GA4 property 561799404, stream 16247446109 and public measurement ID `G-31GLDB1C55` belong to the owner-approved Foody POS account 414297109. `src/lib/marketing/analytics-config.ts` contains this public identifier, not a secret or environment variable. Loading is restricted to production builds on the canonical Foody hosts after explicit Google consent; localhost and Vercel previews never load the tag. The visitor can decline or reopen the choice from the footer. The local preference is `foody-google-analytics-consent-v1`; withdrawal disables this property and clears its first-party cookies. This choice controls Google only; the existing Meta integration and its disclosure remain separate.

`GoogleAnalytics.tsx` sends manual sanitized `page_view` events and `generate_lead` only after the contact API confirms success. Enhanced measurement is off in the GA4 stream, so no generic form capture or duplicate automatic SPA page views are added. Google Signals, ad storage, ad user data and ad personalization are disabled in the client configuration. Page addresses omit queries/fragments and use an allowlist; help pages are aggregated to the localized help index. Referrers are reduced to known provider roots. Lead parameters are closed categories: `language`, `acquisition_source`, `acquisition_channel`, `landing_language`. Recipe and contact values are never passed to this integration. No Measurement Protocol secret, Google Ads link or Tag Manager container is created. Blocked analytics cannot break a confirmed form receipt.

CSP adds only `www.googletagmanager.com` for scripts and `www.google-analytics.com` / `region1.google-analytics.com` for connections. Check deployment receipt and a consenting production visit before reporting data collection as active. The property’s existence alone does not mean the new tag is published or collecting.

## Resource-specific sharing images

`npm run social:generate` retains the three approved homepage cards and derives
411 resource/language PNGs from the marketing copy and published help corpus.
`predev` and `prebuild` run it automatically. `public/assets/sharing/` is generated
and ignored by Git; the deployment artifact includes these static assets.
`src/lib/marketing/share-cards.ts` supplies page-specific editorial image copy,
subject, alt text and versioned addresses. English fallback guides retain their
source-language image. No search title or guide procedure is rewritten for a card.

Run `npm run social:generate && npm run test:social`. The `postbuild` hook validates
sharing images referenced by the actual prerendered HTML, including every help
page; missing assets or unrelated canonical pages sharing one image fail the build.
Bump the style version when the renderer, logo or fonts change. See
`docs/marketing/page-sharing-previews.md` for provenance, caching and review scope.

## Versioned plans and licence quotas (development)

The matching migration 320/API provides editable public modules, composed plans,
prices and categorized capabilities. Backoffice publishes a revision; Landing
Pricing reads the same environment; Admin reviews purchased rights and paid
additions. Employee accounts and physical POS devices use separate quotas.
Accepted contracts and invitations retain their version. See the synchronized
FR/HE/EN billing, staff and catalogue help for the sandbox test procedures.

Marketing CI starts `scripts/marketing-catalogue-fixture.mjs` on loopback port
3109 and passes that API to the Next build. The fixture deliberately changes the
three module prices and supplies a composed plan, named accounts and physical
devices. `MARKETING_CATALOGUE_URL` makes `check-marketing.mjs` verify that published
contract instead of assuming the initial grid. Discovery requests the HTML-only
bot rendering to check metadata on dynamic Pricing without executing JavaScript.
No real catalogue, restaurant, lead or payment is changed by these checks.

## Reviewed commercial grid — 14 December 2026

The software catalogue uses three independent modules: Restaurant 490 ILS/month
with 2 active POS devices, Online 390 standalone, and Kitchen 690 with 1 chef and
1 KDS. Restaurant + Online is 790 with 2 devices; recommended Foody Integral is
1,290 with 3 devices, 1 chef and 1 KDS. Additional active POS devices cost 149.
All prices exclude VAT and are per site. Personal POS accounts are not charged
per employee on these offers; historical named-user grants keep their rules.
Restaurant includes the table-QR web interface; Foody Online handles remote orders.
New subscriptions include Restaurant, Online and Kitchen setup and team training.
The four onboarding tariffs are zero, including on the active view of a previously
published catalogue. Stored revisions and already agreed terms retain their original amounts.
Premium support is optional and quoted separately. Its scope, hours and response
terms depend on the written quote. Hardware and payment services are separate.

The API owns the versioned catalogue. Its reviewed seed is
`foodyserver/internal/entitlements/offer-grid.json`; Landing keeps the identical
marketing grid. In development, **Load reviewed software offers** prepares the
Backoffice draft without publishing it or overwriting equipment/payment prices.
Automatic bundles apply only to new exact-module selections and never remove
features or capacity. Saved quotations, invitations, trials, negotiated prices
and accepted grants retain their snapshots. Production activation requires the
normal coordinated API/client release and catalogue review.
