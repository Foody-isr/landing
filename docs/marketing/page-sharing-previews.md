# Page-specific sharing previews

Updated 17 December 2026.

The homepage, sectors, solutions, pricing, company, contact and kitchen demo
pages have photographic 1200 × 630 JPEGs in Hebrew, French and English. The
homepage centres the full-height register between a handheld terminal and
the kitchen. The localized `service/victa-order-{he,fr,en}.webp` photos show
the Foody POS check for table 8 from the Flutter demo. Its six items total
209 ILS, matching the register. The online ordering page and homepage carousel
keep their storefront images. All photographic cards place a white Foody logo and a
short localized caption on a dark gradient inside the central 630 px square.
The homepage caption participates in its image key independently of the link
title and description.
The generator uses the site’s marketing photos, table QR photo, localized
sample device images, symbol, wordmark and bundled Heebo and Manrope fonts.
Each JPEG must stay at or below 300,000 bytes.

Commercial Open Graph and Twitter titles and descriptions are separate from
search metadata. Document pages, calculators and help resources retain their
illustrated PNGs and existing titles. Search titles, descriptions, canonical
URLs, language alternates and published help text stay independent of the cards.

The page path, locale, visible image copy, subject and style version determine
the file address under `/assets/sharing/`. Text changes generate a new image
address. Increment the relevant style version when changing photo sources, the
renderer, brand assets or fonts. Hashed assets have immutable cache headers; the original homepage
and historical sharing assets are retained. This does not guarantee the refresh
timing or appearance chosen by a messaging application for an already shared URL.

`social-resources.mjs` derives the resource set from the existing marketing copy,
published help corpus and topic metadata. English fallback articles retain their
English canonical image. Draft and internal documentation are excluded. The local
TypeScript loader is a build/test utility for trusted repository modules and
uses the existing compiler; it does not execute visitor text or run in the browser.

The JPEG and PNG files under `/assets/sharing/` are derived build output, ignored by Git and included in the deployment
artifact. Both `predev` and `prebuild` generate missing files. `test:social` checks
resource/locale separation, content-address changes, metadata consistency and
complete published help-source coverage. `postbuild` scans the actual prerendered
HTML and fails if an image is missing, has the wrong format/dimensions, differs
between Open Graph and Twitter, or is shared by unrelated canonical resources.
The HTTP smoke checks fetch images and verify the metadata served to sharing
clients without JavaScript. With protected Vercel previews, check the asset path
on the authenticated deployment. Canonical image URLs still use the public host.

The Open Graph protocol identifies `og:image` as an image representing the page:
https://ogp.me/. Website HTML/image checks establish what Foody serves; a local
preview simulation is not a receipt from WhatsApp. No message to a contact and
no partner outreach is sent for this work. The owner deferred partner requests.

Search/LLM measurement reports remain outside the public repository. Social-image
changes are not represented as proof of improved Google rankings or AI citations.
