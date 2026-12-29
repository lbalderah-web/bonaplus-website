# BONAPLUS website growth log

Concise record of shipped work, dated observations, available measurements and the next highest-value action. Ranking observations are individual checks unless Search Console data confirms a trend.

## 2026-12-29 — From wholesale guide to an itemized quote

- The guide already appeared in a public search for how to order cleaning products wholesale in the Dominican Republic. A distributor result also exposed a direct path to a quote. This is a dated observation, not a ranking or lead trend.
- Connected the guide steps to the current presentation comparison and editable catalog. Added an illustrative mixed order, clarified that 400 boxes are not a minimum, and explained the itemized review before WhatsApp. No prices, titles, business rules or order code changed. Updated only the guide's sitemap date.
- Before editing, all 17 canonical pages and 28 additional linked resources responded; Vercel showed the production build ready and no runtime errors in the preceding 24 hours.
- Next: confirm guide recrawling and use first-party reporting when available to compare 28-day periods. A WhatsApp click is not a received inquiry.

## 2026-12-27 — Catalog search by presentation size

- Reproduced a buyer-facing issue: `cloro 170ml` returned no catalog cards even though the capped presentation was already orderable. Public results for compact size queries included the official homepage and cleaning category and a Dominican distributor for the generic Cloro query; the older Cloro result still showed only 150 ml. These are individual observations, not measured rankings.
- Search now matches product words in either order, with or without accents or spaces before `ml`; a numeric size matches exactly. Existing category filters, reset, catalog, quantities and quotation logic are unchanged.
- Before publishing: Vercel preview `41ed909` was READY and served the exact tested script. Nine catalog queries plus category and reset checks passed; all 17 production canonical URLs, security headers and the legacy redirect were healthy. The protected preview was validated by authenticated request and JavaScript checks; no mobile browser was available for preview validation.
- Next priority: verify Cloro recrawling and compare 28-day Search Console periods when reporting access is available. No traffic, lead or sales change is established.

## 2026-11-30 — Accurate sitemap release dates

- Production health before editing: Vercel production commit `dc7e9de` was `READY`, no open pull requests or newer commits were present, all 17 canonical pages passed H1, self-canonical, image-alternative, loaded-image and horizontal-overflow checks. The legacy product redirect retained `producto=cloro-tapa`, a 400-box capped Cloro selection reached the itemized review without opening WhatsApp, and Vercel reported no runtime errors in the preceding 24 hours.
- Dated search observation: public results reviewed on 2026-11-30 showed the homepage and company page crawled today, while the wholesale and cleaning-category results still reflected their pre-release versions from the prior month. This is an individual crawl observation, not a ranking, traffic or conversion trend.
- Improvement: corrected sitemap `lastmod` dates only for pages with verified November releases: homepage, Cloro and Vinagre to 2026-11-26; wholesale to 2026-11-28. The cleaning category retains its verified 2026-11-29 date. No page title, description, visual, commercial detail or canonical changed.
- Preview verification: Vercel preview `2a19be5` was `READY`; the XML returned HTTP 200 with 17 unique URLs, valid ISO dates and the expected five revised release dates.
- Measurement limitation: Search Console and first-party analytics reporting were unavailable, so no ranking, traffic, inquiry or sales gain is claimed.
- Next priority: allow recrawling and compare Search Console 28-day periods when access becomes available before changing titles or adding new SEO copy.

## 2026-11-29 — Complete cleaning-category Cloro options

- Production health before editing: Vercel production commit `180ade7` was `READY`, no open pull requests or newer commits were present, all 17 sitemap pages loaded with one H1, matching self-canonicals, no blank image alternatives, no broken loaded images and no horizontal overflow. The legacy product redirect retained `producto=cloro-tapa`, required security headers remained present and Vercel reported no runtime errors in the preceding 24 hours.
- Dated search observation: public results reviewed on 2026-11-29 showed the homepage crawled today with the 170 ml capped presentation, while the cleaning-category result was last crawled the prior month and still described only Cloro 150 ml. This is an individual crawl observation, not a ranking, traffic or conversion trend.
- Improvement: updated `/productos-limpieza/` to present Cloro 150 ml and 170 ml with cap, added direct selection links that retain the correct catalog parameter and aligned the category ItemList. Updated only that page's sitemap date; titles and private commercial details were unchanged.
- Preview verification: Vercel preview `32002cb` was `READY`; the category retained one H1 and its production self-canonical, with no broken loaded images or horizontal overflow at the available 1348 px viewport. The 170 ml link selected capped Cloro, an editable 400-box quantity reached the itemized review and WhatsApp was not opened or sent. Mobile CSS and layout were unchanged; a dedicated mobile viewport was unavailable in this run.
- Measurement limitation: Search Console and first-party analytics reporting were unavailable, so no ranking, traffic, inquiry or sales gain is claimed.
- Next priority: allow recrawling and compare Search Console 28-day periods when access becomes available before changing titles or adding new SEO copy.

## 2026-11-28 — Complete wholesale presentation comparison

- Production health before editing: Vercel production commit `c2eb248` was `READY`, no open pull requests or newer commits were present, all 17 sitemap URLs and 45 discovered internal URLs/assets passed, required security headers remained present and Vercel reported no runtime errors in the preceding 24 hours.
- Dated search observation: public results reviewed on 2026-11-28 surfaced the official wholesale, cleaning, company, manufacturer and homepage resources. The wholesale result still reflected the pre-launch 10-presentation comparison; this is a crawl observation, not a ranking or traffic trend.
- Improvement: updated `/mayoristas/` from 10 to the approved 12 presentations and added direct, parameter-preserving selection links for capped Cloro and Vinagre 170 ml alongside their 150 ml versions. The page remains focused on distributor comparison and private quotation.
- Verification: production showed 12 complete product cards with no broken loaded images or horizontal overflow; a 400-box capped Vinagre selection reached the itemized review without opening WhatsApp. The Vercel preview was `READY`; at 1363 px the revised wholesale page had no horizontal overflow, one H1, no broken loaded images and both 170 ml links opened the correct editable capped-product selection. Mobile CSS and layout were unchanged; a dedicated mobile viewport was not available in this run. No inquiry or sales gain is claimed.
- Measurement limitation: Search Console and first-party analytics reporting were unavailable. Vercel Hobby runtime-log retention did not provide a useful 24-hour event report.
- Next priority: allow recrawling and compare Search Console 28-day periods when access becomes available before changing titles or adding new SEO copy.

## 2026-11-27 — Production verification and event-delivery resilience

- Confirmed Vercel production commit `22dcef0` is `READY`; all 17 sitemap URLs returned HTTP 200, the legacy homepage redirect retained `producto=cloro-tapa`, required security headers were present and Vercel reported no runtime errors in the preceding 24 hours.
- Production browser check at 1363 px found 12 product cards, complete product images using `object-fit: contain`, no broken loaded images, one H1, the correct self-canonical and no horizontal overflow. The personal-care filter returned the four approved presentations. A 400-box capped Cloro selection reached the itemized review and stayed on-site; no WhatsApp message was opened or sent.
- Code review found that rejected `sendBeacon` queues could silently drop first-party events. Added a `fetch` fallback only when the browser returns `false`; no analytics identifier, cookie, customer field or new event was added. JavaScript syntax passed and the Vercel preview was `READY`.
- Measurement limitation: Search Console and first-party analytics reporting were unavailable, so no ranking, traffic, inquiry or sales gain is claimed.
- Next priority: allow recrawling and obtain Search Console 28-day comparisons before changing titles or adding new SEO copy.

## 2026-11-26 — Mobile-first usability

- Owner-directed redesign: mobile quick navigation, touch-size catalog search and filter chips, unified two-column product cards with complete visible product images, improved order dock and mobile review sheet. Scoped to homepage; no changes to prices, product specs, SEO titles or branding.
- Pre-release Chromium tests at 390px, 320px and 1440px: 12 product cards, zero broken loaded images, no horizontal overflow or JavaScript page errors. Category filter returned 4 personal-care presentations; 400 boxes of capped Cloro 170 ml reached the itemized review without opening WhatsApp. Production deployment to be verified; no traffic or lead gains claimed.

## 2026-11-26

- Production baseline: four owner-directed releases from the evening of 2026-11-25 culminated in Vercel production commit `1511cfb`, which was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests or newer commits were found before this documentation update.
- Released scope verified: the catalog now distinguishes capped Cloro and Vinagre 170 ml presentations from their 150 ml presentations, bringing the order flow to 12 presentations. The launch selector switches accurately between Cloro and Vinagre, the case rotation controls respond, and the product CTA opens the corresponding order quantity.
- Technical verification: all 17 canonical pages loaded with one H1, matching self-canonicals, no blank image alternatives, no loaded broken images and no horizontal overflow in the available desktop browser viewport. The legacy `/index.html?producto=cloro-tapa` route retained its selection parameter when redirecting to the canonical homepage.
- Order verification: a 400-box Vinagre con tapa selection reached the itemized review as 170 ml and displayed the expected wholesale-volume guidance. No contact details were entered and no WhatsApp message was prepared or sent.
- Documentation: aligned the SEO intent map with the 12 current presentations and the approved 170 ml capped Cloro and Vinagre variants. No search titles or descriptions were changed.
- Testing limitation: the desktop launch and interaction were visually inspected. A dedicated mobile viewport was not available in this run; responsive rules and horizontal overflow were checked, but this is not a substitute for a full mobile visual review.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no impressions, clicks, inquiries, sales or ranking gain is attributed to the release.
- Next priority: complete a dedicated mobile visual check when a mobile viewport is available, allow recrawling, and use Search Console 28-day comparisons before changing SEO titles or page copy.

## 2026-11-10

- Production baseline: Vercel production for `main` commit `6ab8eb7` was `READY`; no runtime errors were reported during the preceding 30 minutes, and no open pull requests or newer commits were found.
- Search observation: the homepage, company page, wholesale page, cleaning category, buyer guide and Cloro product page surfaced in public results reviewed on 2026-11-10. The dedicated manufacturer page still did not surface, including in a URL-specific site search. This is an individual discovery observation, not a ranking, traffic or conversion trend.
- Finding and shipped improvement: the manufacturer page was present in the sitemap but received no contextual links from the homepage, wholesale page, cleaning category, company page or buyer guide. Added relevant links from the homepage manufacturing section, the wholesale page and the cleaning category; completed the manufacturer page's self-referencing Spanish/x-default language signals and Open Graph URL without changing its title or business claims.
- Verification before publication: the six priority pages returned HTTP 200 with one H1, matching self-canonicals, descriptive image alternatives and security headers. A Shampoo 90 ml request for 400 boxes reached the itemized review with the expected wholesale-volume message, without preparing or sending WhatsApp.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no impressions, clicks, inquiries, sales or ranking gain is attributed to this change.
- Next priority: allow recrawling, then use Search Console 28-day comparisons when available before changing titles or page copy.

## 2026-11-02

- Production baseline: Vercel production for `main` commit `66c0655` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests or newer commits were found.
- Shipped: removed the homepage's non-reciprocal English `hreflang` alternate. `/en/` is the authorized English companion to `/exportaciones/`, not a translation of the domestic homepage; the international pair retains reciprocal `es-DO`/`en` alternates and self-canonicals.
- Search observation: the homepage, wholesale page, cleaning category, company page, buyer guide and Cloro product page surfaced in public results reviewed on 2026-11-02, while the dedicated manufacturer page did not surface consistently. This is an individual discovery observation, not a ranking, traffic or conversion trend.
- Verification: the homepage, wholesale, cleaning, manufacturer, Spanish export and English pages returned HTTP 200; robots and the 17-URL sitemap returned HTTP 200, and security headers remained present. A Vinagre 150 ml request for 400 boxes reached the itemized review with the expected wholesale-volume message without preparing or sending WhatsApp.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no impressions, clicks, inquiries, sales or ranking gain is attributed to this correction.
- Next priority: connect Search Console and compare the latest 28 days with the previous 28 before changing SEO titles or page copy; continue allowing the manufacturer page time to be discovered.

## 2026-10-29

- Production baseline: Vercel production for `main` commit `0829002` remained `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests or newer commits were found.
- Search observation: the official English companion page `/en/` surfaced in the public search results reviewed on 2026-10-29. The homepage, company page, cleaning category, wholesale page and Spanish export page also surfaced, while the dedicated manufacturer page did not surface consistently. These are individual discovery observations, not a ranking, traffic or conversion trend.
- Verification: the homepage, wholesale, cleaning, manufacturer, Spanish export and English pages returned HTTP 200 with one H1 and matching self-canonicals; robots and the 17-URL sitemap returned HTTP 200. HSTS, frame-ancestor protection and MIME-sniffing protection remained present.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no impressions, clicks, inquiries, sales or ranking gain is attributed to the discovery.
- Next priority: connect Search Console and compare the latest 28 days with the previous 28 before changing SEO titles or page copy; continue allowing the manufacturer page time to be discovered.

## 2026-10-05

- Production baseline: Vercel production for `main` commit `5cb2385` remained `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests or newer commits were found.
- Search observation: the official `/exportaciones/` page surfaced in the public search results reviewed on 2026-10-05, while the manufacturer and English companion pages did not surface consistently. This is an individual discovery observation, not a ranking, traffic or conversion trend.
- Verification: the homepage retained its canonical, single H1 and contained layout; a Lavaplatos 150 ml request for 400 boxes reached the itemized review with the expected wholesale-volume message, without opening or sending WhatsApp.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no impressions, clicks, inquiries, sales or ranking gain is attributed to the discovery.
- Next priority: allow the manufacturer and English companion pages more crawl time and connect Search Console before changing SEO titles or page copy.

## 2026-09-23

- Production baseline: Vercel production for `main` commit `1357791` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found. PR #22's cleanup is live.
- Search observation: fresh public checks did not reliably surface the new manufacturer or export pages, while broad wholesale queries continued to return noisy or unrelated results. This is an individual crawl/search observation, not a ranking trend; the release needs time and Search Console evidence.
- Shipped: aligned the management, SEO and growth documents with the owner-authorized 17-page production scope, including the manufacturer page, Spanish export page and limited English international companion. Recorded the current performance baseline so future maintenance does not revert the newer approved scope.
- Verification: all 17 sitemap pages returned HTTP 200 with one H1 and a matching self-canonical; 42 internal routes/assets had no broken response. HTTPS and legacy redirects preserve the product-selection query. Desktop had no horizontal overflow, all product images loaded fully, the lazy footer map loaded on approach, and a Shampoo 90 ml request for 400 boxes reached the itemized review without sending WhatsApp. No site-origin console errors were observed.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no ranking, traffic, inquiry or sales gain is attributed to recent releases.
- Next priority: connect Search Console and compare the latest 28 days with the previous 28, separating branded/non-branded, Dominican and international traffic before choosing another SEO change.

## 2026-09-18

- Production baseline: Vercel production for `main` commit `b09370a` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: individual checks surfaced the official homepage and wholesale guide, while the new personal-care hub was not yet present in the reviewed results and the homepage result still reflected pre-redesign content. This is a crawl observation, not a ranking trend.
- Shipped: corrected sitemap `lastmod` dates for all 14 public pages to the actual 2026-09-17 redesign date, giving crawlers an accurate freshness signal after the site-wide visual and catalog update. No visual or commercial content was changed.
- Verification: all 14 sitemap routes loaded with matching canonicals, H1s, images and no desktop overflow. Search, category filters, quantity retention and a two-product 400-box WhatsApp quotation were tested without sending a message.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no ranking, traffic or lead gain is attributed to this change.
- Next priority: allow the redesign and personal-care hub time to be recrawled; improve product imagery only when approved higher-resolution source material is available.

## 2026-09-17

- Production baseline: Vercel production for `main` commit `59f6b64` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: individual checks did not yet surface the one-day-old personal-care hub, while a branded Shampoo Bonaplus search still surfaced a distributor before the official product resource. This is an individual observation, not a ranking trend.
- Shipped: connected the cleaning and personal-care category hubs to each other and corrected sitemap `lastmod` dates for pages actually changed on 2026-09-16 and 2026-09-17, strengthening crawl paths without adding another URL.
- Verification: reciprocal links, sitemap consistency, canonical routes, security headers and the product-to-quotation path were checked after publication.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no ranking, traffic or lead gain is attributed to this change.
- Next priority: let the new hub accumulate crawl signals and improve product imagery only when approved higher-resolution source material is available.

## 2026-09-16

- Production baseline: Vercel production for `main` commit `6ec9095` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: individual Dominican searches for wholesale personal-care, shampoo and rinse suppliers surfaced retail comparison pages, specialist manufacturers, social sellers and international marketplaces, while Bonaplus had separate product pages but no official category resource for this buyer intent.
- Shipped: created `/productos-cuidado-personal/` as the official Shampoo and Rinse wholesale hub, with verified presentations, private-pricing and nationwide-distribution guidance, direct catalog links, `ItemList`, `FAQPage`, breadcrumbs, social metadata and sitemap coverage. Linked it from the homepage, wholesale guide, wholesale page and both product pages.
- Verification: canonical, structured data, desktop layout, internal links and the product-to-quotation path were checked.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no ranking, traffic or lead gain is attributed to this change.
- Next priority: monitor discovery of the new hub and improve remaining product imagery only when approved source material is available.

## 2026-09-15

- Production baseline: Vercel production for `main` commit `040a341` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: individual Dominican checks for `líquido para calzado al por mayor República Dominicana`, `Líquido para Calzado Bonaplus` and `betún líquido para zapatos al por mayor República Dominicana` surfaced retail catalogs and Bonaplus social posts, while the official product page was absent from the reviewed results; the official homepage did appear.
- Shipped: expanded the official Líquido para Calzado Bonaplus page with first-party answers about its approved 90 ml presentation, approximate wholesale quantities, private pricing and nationwide distribution; added matching `FAQPage` structured data and links to the cleaning-products hub and buyer guide.
- Verification: canonical, product image dimensions, desktop overflow, structured data and the product-to-quotation path were checked.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no ranking, traffic or lead gain is attributed to this change.
- Next priority: monitor official product-page discovery and replace low-resolution product imagery only when an approved source is available.

## 2026-09-14

- Production baseline: Vercel production for `main` commit `049667b` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: an individual search check for `Vainilla Bonaplus República Dominicana` surfaced a third-party product page with detailed claims, while the official Bonaplus product page was not present in the reviewed results; the official homepage did appear.
- Shipped: expanded the official Vainilla Bonaplus page with clearly identified first-party answers about its approved 90 ml presentation, approximate wholesale quantities, private pricing and nationwide distribution; added matching `FAQPage` structured data and links to the wholesale catalog and buyer guide.
- Verification: canonical, product image dimensions, desktop overflow, structured data and the product-to-quotation path were checked.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no ranking, traffic or lead gain is attributed to this change.
- Next priority: evaluate the Líquido para Calzado page against current retail and wholesale results, and replace low-resolution product imagery only when an approved source is available.

## 2026-09-13

- Production baseline: Vercel production for `main` commit `c39e915` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: an individual Dominican search check for `vinagre al por mayor República Dominicana` surfaced distributor and retail pages, including a dedicated wholesale catalog, rather than the official Vinagre Bonaplus page.
- Shipped: expanded the official Vinagre Bonaplus page with visible buyer answers about its approved 150 ml presentation, approximate wholesale quantities, private pricing and nationwide distribution; added matching `FAQPage` structured data and direct links to the wholesale catalog and buyer guide.
- Verification: canonical, product image dimensions, desktop overflow, structured data and the product-to-quotation path were checked.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no ranking, traffic or lead gain is attributed to this change.
- Next priority: strengthen the next under-served approved product page only where search evidence supports it; replace low-resolution imagery when an approved source becomes available.

## 2026-09-12

- Production baseline: Vercel production for `main` commit `a3a3b75` was `READY`; no open pull requests were found before editing.
- Search observation: an individual search check for `Industria Plus B&G` surfaced the official Instagram profile ahead of the official company page, while a broader Bonaplus/company search surfaced the official homepage.
- Shipped: strengthened internal discovery of the official `/empresa/` page from the homepage, wholesale page, buyer guide and cleaning-products hub; completed its Open Graph image details and Twitter sharing metadata.
- Verification: the company page image was confirmed at 1320 × 1393 pixels before publishing; canonical, H1 and responsive overflow checks passed.
- Measurement limitation: Google Search Console and first-party analytics were not available, so no ranking, traffic or lead gain is attributed to this change.
- Next priority: monitor official company-page discovery and improve only the remaining approved low-resolution product imagery when a verified source is available.

## 2026-09-11

- Production baseline: Vercel production for `main` commit `e6e1a60` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: an individual Dominican search check for `desinfectante al por mayor República Dominicana` surfaced social sellers rather than the official BONAPLUS page; a branded search for `Desinfectante Bonaplus` did not surface the official product page in the reviewed results.
- Shipped: strengthened the official Desinfectante page with visible buyer answers about its approved 90 ml presentation, approximate wholesale quantities, private coordination and nationwide distribution; added matching `FAQPage` structured data and direct internal links to the cleaning-products hub and wholesale buyer guide.
- Measurement limitation: Google Search Console and first-party analytics were not available in this run, so no ranking, traffic or lead gain is claimed.

## 2026-09-10

- Production baseline: Vercel production for `main` commit `2b15e20` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: an individual Dominican search check for `productos de limpieza al por mayor República Dominicana` continued to surface distributors, catalog sites and social profiles rather than BONAPLUS product pages. A separate search for the Bonaplus–Industria Plus B&G identity did not resolve the official relationship reliably.
- Shipped: completed accurate Open Graph and Twitter metadata for Líquido para Calzado, Lavaplatos, Vainilla, Vinagre and Desinfectante, including share titles, descriptions, image dimensions and accessible image text; refreshed sitemap modification dates for the affected pages.
- Measurement limitation: Google Search Console and first-party analytics were not available in this run, so no ranking, traffic or lead gain is claimed.

## 2026-09-09

- Production baseline: Vercel production for `main` commit `b664ff4` was `READY`; no runtime errors were reported during the preceding 24 hours, and no open pull requests were found.
- Search observation: an individual Dominican search check for `shampoo al por mayor República Dominicana` was dominated by international marketplaces and retail beauty suppliers; `rinse para cabello al por mayor República Dominicana` likewise surfaced social and retail listings rather than the official BONAPLUS product pages.
- Shipped: strengthened the official Shampoo and Rinse pages with visible wholesale-buyer answers covering the two approved presentations, approximate order quantities and nationwide distribution; added matching `FAQPage` structured data, internal links to the buyer guide and catalog, and complete Twitter title, description and image-alt metadata.
- Measurement limitation: Google Search Console and first-party analytics were not available in this run, so no ranking, traffic or lead gain is claimed.

## 2026-09-08

- Production baseline: Vercel production for `main` commit `c7c4b2e` was `READY`; no runtime errors were reported during the preceding 24 hours.
- Search observation: an individual Dominican search check for `lavaplatos al por mayor` was dominated by dishwasher-appliance pages. Adding `líquido` surfaced relevant cleaning-product suppliers and retail catalogs, confirming that the official product page needed clearer intent.
- Shipped: clarified the official product name and search metadata as `Lavaplatos líquido Bonaplus`; extended direct product-page handoff to the editable order builder across vinagre, lavaplatos, vainilla, líquido para calzado and desinfectante; added separate 150 ml and 90 ml handoffs for rinse and shampoo.
- Measurement limitation: Google Search Console and first-party analytics were not available in this run, so no ranking, traffic or lead gain is claimed.

## 2026-09-07

- Production baseline: Vercel production for `main` commit `739d3b6` was `READY`; no runtime errors were reported during the preceding 24 hours.
- Search observation: an individual Dominican search check for wholesale cleaning products and cloro surfaced retail catalogs, distributors and manufacturers, while the official BONAPLUS cloro page did not surface in the reviewed results.
- Shipped: expanded the official Cloro Bonaplus page with buyer questions about order quantity, private pricing and nationwide distribution; added direct links to the cleaning-products hub and buyer guide; enabled a product-page CTA that preselects cloro in the editable homepage order builder; completed high-resolution Open Graph and Twitter image metadata for this page.
- Measurement limitation: Google Search Console and first-party analytics were not available in this run, so no ranking, traffic or lead gain is claimed.

## 2026-09-06

- Production baseline: Vercel deployment for `main` commit `85a81e4` was `READY`; no runtime errors were reported during the preceding 24 hours.
- Search observation: public results for Dominican wholesale cleaning-product queries continued to feature distributors and catalog sites such as Suplisol, Cary Industrial and La Tienda de la Fábrica. BONAPLUS did not surface in this individual check.
- Shipped: strengthened internal discovery of `/productos-limpieza/` from the homepage, wholesale page and buyer guide; aligned its `x-default` hreflang with its canonical URL; refreshed sitemap modification dates for materially changed pages.
- Measurement limitation: Google Search Console and first-party analytics were not available in this run, so no ranking, traffic or lead gain is claimed.

## Prioritized backlog

1. Measure impressions, clicks and queries for the domestic hubs plus `/fabricante-productos-limpieza/`, `/exportaciones/` and `/en/` when Search Console access is available; compare the latest 28 days with the previous 28 and separate branded/non-branded, Dominican and international traffic.
2. Improve product-image resolution where a verified owner-approved higher-resolution source exists, especially the current low-resolution desinfectante artwork; preserve the image marked final in repository history until then.
3. Strengthen another existing product page only when current search evidence supports useful, non-redundant buyer content; prioritize a page whose intent is not ambiguous.
4. Seek owner approval before preparing any external directory or business-citation submissions; do not contact third parties autonomously.

## 2026-09-17 — Modern design and catalog discovery

- Added a product-led homepage and a shared responsive visual system across all 14 public pages, preserving the approved logo, brand colors, headline, catalog and commercial information.
- Added category filters, accent-insensitive product search, useful empty results, and an itemized review before the WhatsApp form. Quantities persist when changing filters.
- Added purchasing FAQs and reused existing imagery without new dependencies or tracking.
- Validation: JavaScript syntax and local HTML asset/navigation paths passed. Vercel preview READY. Browser checked desktop plus 390px and 768px frames; mobile content fits without horizontal overflow. Verified mobile menu, filters, search/reset, quantity retention and a two-product 400-box order review. No WhatsApp messages sent. Removed temporary responsive QA page before production.

## 2026-09-18 — Campaign and editorial redesign

- Rebuilt the homepage around a blue product campaign, large typography, staggered category stories, an expanded company section and a clearer wholesale purchase sequence. Applied one responsive design system across all 14 public pages while preserving approved identity, URLs, commercial facts and search metadata.
- Added an original product campaign composition based on existing catalog imagery. Delivered the hero in WebP (about 157 KB) and eight optimized catalog artworks (about 293 KB combined). Catalog content remains present in the initial HTML.
- Improved the order builder with editable review quantities, product removal and tab-local selection persistence across product navigation. Customer contact details are not stored.
- Validation: JavaScript syntax, HTML asset/navigation paths, unique IDs, structured-data parsing and whitespace checks passed. Vercel preview READY; reviewed the desktop homepage and a product page, plus 390px and 768px layouts without horizontal overflow. Tested mobile navigation, category filters, empty search/reset, product-page return with a retained 250-box selection, a two-product 400-box review, immediate quantity updates and removal of the final item. No site JavaScript errors observed and no WhatsApp messages sent.
- Removed the temporary responsive QA page before production and refreshed sitemap modification dates. No traffic, conversion or ranking gains are claimed without measurement.

## 2026-09-18 — Complete imagery and cleaner branding

- Removed the added + from the header and footer wordmarks and applied the same Bonaplus wordmark across all 14 pages. Recorded the owner's preference in the site management rules.
- Reframed product artwork without cover cropping or hover zoom. Moved category captions and catalog labels outside the photos, reduced oversized corner masks, and changed mobile categories to complete cards instead of a partially visible carousel.
- Replaced cropped collages on five inner pages with complete product galleries. Used the existing higher-resolution single-bottle shampoo photograph, delivered as an optimized WebP; aligned its product and social metadata.
- Refined the campaign proportions and allowed the national distribution image to retain its full composition.
- Validation: all 14 pages passed the rendered layout and image-fit audit at 320, 390, 768 and 1280 px. No horizontal page overflow, cover-fit product images or broken loaded images were observed. Header branding reads Bonaplus without an added symbol. JavaScript syntax, local navigation/assets, unique IDs, JSON-LD parsing and whitespace checks passed. Reviewed desktop and mobile screenshots of the campaign, category cards and company gallery.
- An additional browser interaction was blocked by automatic approval review due to a usage limit after the layout audit had completed. No additional order-flow validation is claimed for this styling revision. The temporary QA page was removed before production.

## 2026-09-19 — Wholesale SEO and canonical discovery

- Audit: the wholesale and cleaning category pages shared the same H1 and nearly the same search intent. Non-trailing-slash and explicit `index.html` URLs returned duplicate HTTP 200 content. The homepage catalog's structured entries lacked product URLs, and the homepage, rinse and desinfectante social images had dimensions that did not match their files.
- Differentiated `/mayoristas/` around distributor purchasing. Replaced a keyword-heavy product paragraph with a comparison of eight lines and ten presentations, each with a direct handoff to the editable box selection. Clarified the usual 400-box order as a reference rather than a fixed minimum.
- Added visible breadcrumbs on all 13 inner pages, aligned their structured data and linked related products. Updated product titles with Bonaplus and the verified sizes, clarified cleaning category copy, and connected catalog and product page entities. Completed and corrected social image metadata across all 14 pages.
- Added permanent redirects for explicit index files and a trailing-slash policy matching the existing canonical URLs. Refreshed sitemap dates for the pages materially updated in this release. Added `SEO_PLAN.md` with page intent, evidence requirements, measurement limits and a prioritized growth backlog.
- Validation: all 14 pages pass unique title/description, H1, canonical, sitemap, local link/anchor/asset and JSON-LD checks. Social image dimensions match the actual files. JavaScript syntax and whitespace checks pass. Vercel preview is READY. HTTP checks confirm 308 redirects, preservation of the `producto` query parameter, and 200 responses for robots, sitemap and CSS.
- Browser: checked the new wholesale page at 320, 390, 768 and 1280 px plus representative product/category layouts; no horizontal overflow or broken loaded images. Reviewed the comparison table in desktop and mobile screenshots. The new Rinse 90 ml link selects the correct product and opens the itemized review; no WhatsApp message was sent. Corrected singular box wording discovered in this review. Browser-extension diagnostic messages were excluded from site-error findings.
- Removed the temporary responsive review page before production. No Search Console or first-party analytics access was available; public search observations are not a ranking baseline and no traffic, lead or ranking increase is claimed.
