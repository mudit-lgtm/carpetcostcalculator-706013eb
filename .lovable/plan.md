# Full SEO + UX overhaul plan

Based on your GSC export (top winners: "carpet installation near me", "how much to carpet a 20x20 room", "3 rooms of carpet for $399", "lowes carpet install", "how much to carpet 13 stairs", "carpet replacement cost calculator"; biggest zero-click impressions: "carpet calculator" 709, "carpet installation cost calculator" 682, "carpet cost calculator" 606, "home depot carpet installation cost per square foot 2026" 592, "12x12 room" 505, "stair carpet calculator" 84). The plan is built around capturing those keywords properly.

## 1. One calculator per page (kill duplication)

Refactor `src/pages/Index.tsx` so the homepage shows ONLY the unified `FlagshipCalculator` (room mode) plus hero, trust signals, and a "Pick your calculator" grid linking to the dedicated tools. Remove from the homepage: `StairCalculatorSection`, `MultiRoomCalculator`, `CarpetTileCalculator`, `CarpetMaintenanceCalculator`, `CarpetComparisonTool`, `RetailerComparison`, `FloorComparisonTool`, `CarpetTypeGuide`, `StepByStepGuide`, `BrandSpecificNotes`, `ConversionTables`, `CostRangesTable`, `QuickCostReference`. Each of those moves to exactly one dedicated page (the page where it ranks).

Mapping (component → owning page):

- Stair calculator → `/stair-carpet-calculator/`
- Multi-room calculator → `/multi-room-carpet-calculator/`
- Carpet tile calculator → `/carpet-tile-calculator/`
- Maintenance calculator → `/carpet-maintenance-cost-calculator/`
- Comparison tool (Lowe's vs HD) → `/lowes-vs-home-depot-carpet-installation/`
- Retailer comparison → `/best-carpet-retailers/`
- Floor comparison → `/carpet-vs-hardwood-vs-vinyl-cost/`

## 2. Keyword-rich slugs + safe redirects (no loops, no 404s)

New slugs (chosen from GSC queries with real impressions):

```text
old slug                          → new slug
/calculator/                      → /carpet-installation-cost-calculator/
/stairs/                          → /stair-carpet-calculator/
/10x12-room/                      → /how-much-to-carpet-a-10x12-room/
/12x12-room/                      → /how-much-to-carpet-a-12x12-room/
/15x15-room/                      → /how-much-to-carpet-a-15x15-room/
/20x20-room/                      → /how-much-to-carpet-a-20x20-room/
/lowes-vs-home-depot/             → /lowes-vs-home-depot-carpet-installation/
/lowes-carpet-installation/       → /lowes-carpet-installation-cost-calculator/
/installation-cost-per-sq-ft/     → /carpet-installation-cost-per-square-foot-2026/
/cheap-carpet-installation/       → /99-dollar-carpet-installation-near-me/
/3-rooms-carpet-399/              → /3-rooms-of-carpet-for-399-deals/
/replace-carpet-cost/             → /carpet-replacement-cost-calculator/
/whole-house/                     → /cost-to-carpet-a-whole-house/
/multi-room/                      → /multi-room-carpet-calculator/
/retailers/                       → /best-carpet-retailers-compared/
/faq/                             → /carpet-installation-faq/
```

New pages added (high-impression keywords with zero clicks today):

- `/home-depot-carpet-installation-cost-calculator/` (covers HD calculator + cost queries)
- `/carpet-cost-per-square-foot/` 
- `/carpet-vs-hardwood-vs-vinyl-cost/`
- `/carpet-tile-calculator/`
- `/carpet-maintenance-cost-calculator/`
- `/carpet-installation-near-me/` (geo hub linking to state pages)

Redirect strategy (loop-safe, single hop):

- `vercel.json` gets a `redirects` array with `permanent: true` mapping each OLD path → NEW path. Vercel processes these BEFORE rewrites, so React never sees the old URL → no client-side loop possible.
- The `HashMigrator` in `App.tsx` is updated to map old `#hash` → NEW slug (single hop) and is guarded by `if (location.hash && !location.pathname.startsWith(target))` to prevent re-firing.
- Old routes are REMOVED from `App.tsx` so they can't be matched after the 308 redirect resolves.
- `scripts/prerender.ts` writes static HTML at the new slug only; the build verifies no two routes share the same target.

## 3. Hash URL preservation (already-indexed pages)

Current indexed hashes (`/#calculator`, `/#stair-carpet-calculator`, `/#comparison-tool`, `/#retailers`, `/#faq`, `/#multi-room`) get explicit JS redirects in `HashMigrator` to the new keyword slugs above. Plus a `<noscript>` fallback `<meta http-equiv="refresh">` injected by the prerender for the homepage so non-JS crawlers (LinkedIn/Slack) follow the hash too.

## 4. Per-page unique SEO/AEO/GEO content + schema

`src/lib/routes.ts` becomes the data source. For EACH route I add:

- Unique `title` (≤60 chars, primary keyword first)
- Unique `description` (≤160 chars, secondary keyword + USD price range + "2026")
- `h1` matching the head query (e.g., "How Much Does It Cost to Carpet a 12x12 Room in 2026?")
- `geo`: `{ country: "US", priceCurrency: "USD", areaServed: ["United States"] }` injected into schema
- `aeo` block: 4-6 first-person/voice-style Q&As specific to the keyword (e.g., for /20x20: "How much does a 20x20 carpeted room cost?"). NOT the generic FAQ.
- Per-page `Article` + `BreadcrumbList` + `FAQPage` + (where relevant) `HowTo`, `Product` (for retailer pages), `Service` (for "near me" page) JSON-LD
- `keywords` (used for internal-link relevance ranking, not meta keywords)
- `relatedSlugs[]` — the 5-7 most contextually relevant other pages (used by the contextual interlink component)

`SeoPageShell.tsx` is split:

- Generic chrome stays
- The body becomes `<PageContent route={route} />` that pulls a per-route MDX-like content module from `src/content/<slug>.tsx`. Each module has: intro paragraph, the owning calculator component, a 2026 price-table specific to the keyword, geo notes (US national + 5 highest-impression states), AEO Q&A block, and a "Related calculators" interlink grid (NOT the generic FAQ).

## 5. Professional in-content interlinking (not in footer)

New component `src/components/RelatedCalculators.tsx`:

- Icon-box grid (3-col desktop, 2-col tablet, 1-col mobile)
- Each card: lucide icon + title + 1-line benefit + "Use calculator →"
- Pulls from `route.relatedSlugs` so links are contextual, not generic
- Rendered mid-content (after the calculator, before FAQ) on every SEO page

New component `src/components/InfoBoxLink.tsx` for inline contextual links inside prose paragraphs — used in the per-page content modules so paragraphs naturally link "see our [stair carpet calculator](…)" style.

Footer is stripped to: legal links, contact, social, single "Sitemap" link to a clean `/sitemap/` HTML page that lists all 20+ pages grouped by category. No more dumped link wall in the footer.

## 6. Header/footer redesign (mobile-first, professional)

Header — calculator pages only:

```
Logo | Calculators ▾ | Compare ▾ | Guides | Sign in (placeholder)
```

- "Calculators" mega-menu: Room, Stairs, Multi-Room, Whole House, Tile, Maintenance, Replacement
- "Compare" dropdown: Lowe's vs HD, Retailers, Carpet vs Hardwood
- Mobile: full-screen sheet drawer (shadcn `Sheet`), 44px touch targets, accordion sections, sticky "Open Calculator" CTA at bottom

Footer — all pages, organized:

- Column 1: Calculators (7 links)
- Column 2: Compare & Guides (5 links)
- Column 3: 2026 Prices by Room (5 links)
- Column 4: Company (About, Contact, Privacy, Terms, Sitemap)
- Bottom bar: copyright, ads disclosure

## 7. AdSense approval pages (required policy pages)

New routes with full prerendered content:

- `/about-us/` — E-E-A-T: who we are, methodology, data sources (BLS, HomeAdvisor, Lowe's/HD public pricing), update cadence
- `/contact-us/` — real form (mailto for now) + business email + response-time SLA
- `/privacy-policy/` — GDPR + CCPA + Google AdSense disclosure (cookies, DoubleClick, personalized ads opt-out link)
- `/terms-and-conditions/` — estimates are informational, no warranty, affiliate disclosure
- `/disclaimer/` — pricing accuracy disclaimer
- `/editorial-policy/` — how prices are sourced and reviewed (boosts E-E-A-T)

All four are added to `routes.ts`, prerendered, linked from footer, and added to sitemap.

## 8. Ads cleanup

- Remove `src/components/NativeBanner.tsx` (Adsterra) and all imports
- Strip Adsterra `<script>` tags from `index.html`
- Strip Adsterra-specific CSS guards from `src/index.css`
- `src/components/AdBanner.tsx` becomes a pure AdSense `<ins class="adsbygoogle">` slot with `data-ad-client="ca-pub-9275267797924945"` and `data-ad-format="auto"` + `data-full-width-responsive="true"`
- Confirm Auto Ads stays enabled in `index.html`
- Keep `public/ads.txt` as-is

## 9. Sitemap + robots fix

- `scripts/generate-sitemap.ts` rewritten to emit ONLY new slugs (no old paths), with `<lastmod>` = today, correct priorities, and the `xmlns:xhtml` namespace removed (Search Console rejected it — that's the submission error).
- `public/sitemap.xml` is generated at predev/prebuild AND copied to `dist/` (verified in build step).
- `vercel.json` adds a `headers` rule serving sitemap as `application/xml; charset=utf-8` (already there — verified).
- `public/robots.txt` adds explicit disallow for `/api/`, `/_*`, and old hash patterns; keeps single Sitemap line.
- Add `scripts/validate-sitemap.ts` run in `predeploy` that fetches each URL from dist/, asserts 200 + presence of canonical + JSON-LD. Fails the build on regression.

## 10. Color palette refresh

Current red/maroon → switch to a more trustworthy financial-tool palette while keeping warmth (carpet ≠ cold blue):

- Primary: `hsl(15 75% 42%)` — burnt sienna (warm, premium, distinct from Lowe's blue & HD orange)
- Accent: `hsl(35 85% 55%)` — amber CTA
- Background: `hsl(30 25% 98%)` — warm off-white
- Surface: `hsl(30 15% 96%)`
- Foreground: `hsl(20 15% 12%)`
- Muted: `hsl(30 10% 45%)`
- Success: `hsl(150 55% 38%)`
- All applied via `index.css` HSL tokens; no component changes needed because everything already uses semantic tokens.

I'll confirm this palette before applying — see "Decisions needed" below.

## 11. Mobile polish

- Audit every SEO page at 375×667 and 414×896 in the preview
- Remove blank space: replace `py-16` → `py-8 md:py-16` everywhere; collapse empty grids
- Calculator inputs: 16px font (no iOS zoom), 44px height
- Sticky bottom "Calculate" CTA on mobile calculator pages
- Tables → horizontal-scroll wrapper on mobile, never overflow viewport
- Lazy-load below-fold images, `loading="lazy"` on all `<img>`

## Technical details (for the engineer pass)

- `routes.ts`: extend `RouteMeta` with `aeo`, `geo`, `relatedSlugs`, `keywords`, `contentModule` fields
- `src/content/*.tsx`: one file per SEO page, exports `{ Intro, PriceTable, GeoNotes, AeoBlock }`
- `src/components/RelatedCalculators.tsx`, `src/components/InfoBoxLink.tsx`: new
- `src/components/Header.tsx`: rewritten with `NavigationMenu` (shadcn) + `Sheet` for mobile
- `src/components/Footer.tsx`: 4-column grid, no link dump
- `src/pages/policies/*`: AboutUs, ContactUs, PrivacyPolicy, Terms, Disclaimer, EditorialPolicy
- `src/App.tsx`: routes updated to new slugs + 6 policy routes; old routes deleted
- `vercel.json`: `redirects[]` array (308) for every old slug, BEFORE rewrites
- `scripts/prerender.ts`: reads contentModule, injects per-route Article+FAQ+Breadcrumb+geo schema
- `scripts/generate-sitemap.ts`: emits new slugs only
- `scripts/seo-review.ts`: extended to assert unique title, description, h1, canonical, ≥1 FAQPage schema, ≥3 contextual internal links per page
- Adsterra removal: delete file, grep imports, strip `index.html`
- `index.css`: palette swap

## Decisions needed before I start

(I will not start implementation until you answer.)

1. **Color palette** — go with the burnt sienna / amber I proposed, or want to pick from preset palettes (e.g., Navy Trust, Emerald Prestige, Forest & Moss)? approved
2. **Contact form** — mailto only (zero backend, fastest), or enable Lovable Cloud and store submissions + email notification?: yes
3. **Old slug retention** — confirm I should fully remove `/calculator/`, `/stairs/`, etc. and only serve the new keyword-rich slugs (with 308 redirects from old → new). This is what GSC + Google guidelines recommend; just confirming you accept losing the old URLs.: YES
4. **Domain in canonical** — keep `https://carpetcostcalculator.vercel.app` (current) or do you want me to switch to a different domain you plan to attach? continue with `ttps://carpetcostcalculator.vercel.app`