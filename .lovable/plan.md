## Goal

Convert every tool page from a "blog with calculator buried inside" into a **utility page**: calculator above the fold, supporting content underneath. Each page ships 1500+ words of GEO/AEO-optimized content, mobile-friendly formatting, complete schemas, and contextual in/outbound links. Re-verify prerender output works through `vercel.json`.

---

## 1. Tool-first page template

Refactor `SeoPageShell` + `src/pages/seo/index.tsx` to a fixed structure used by every tool page:

```text
[Breadcrumb]
[H1 + 1-line value prop with <strong> keyword highlight]
[CALCULATOR — visible above the fold, sticky CTA on mobile]
[Instant-answer summary box (40-60 words, AEO snippet target)]
[At-a-glance price table]
[Cost breakdown — short paragraphs (≤3 sentences) + bullet pointers]
[GEO block: regional pricing table + state callouts]
[How-it-works steps (HowTo schema)]
[Comparison / Tips bullets]
[FAQ accordion (≥6 Q&A, FAQPage schema)]
[Authority sources: 3-5 outbound links to .gov/.edu/industry (HomeAdvisor, Angi, HUD, BLS, CRI)]
[RelatedCalculators interlinks (inbound)]
```

Rules enforced in the shell:
- Calculator mounts before any prose
- All target keywords wrapped in `<strong>` on first use
- Short paragraphs (≤3 sentences), `<ul>` pointers, `<h2>`/`<h3>` every ~150 words
- Mobile: 16px base, 44px tap targets, no horizontal scroll on tables (wrap in `overflow-x-auto`)

## 2. 1500+ word content for every tool page

Expand `src/pages/seo/index.tsx` so each of the 16 routes has dedicated, non-duplicated copy targeting its primary keyword cluster from the Search Console sheet:

| Page | Primary keyword | Add sections |
|---|---|---|
| /carpet-installation-cost-calculator/ | carpet installation cost calculator | Fiber guide, padding guide, labor breakdown, removal cost, regional table, 8-Q FAQ |
| /stair-carpet-calculator/ | cost to carpet 13 stairs, stair runner cost | Per-step math, runner vs full wrap, pie/winder, materials, 6-Q FAQ |
| /10x12, /12x12, /15x15, /20x20 room | cost to carpet a NxN room | Sq ft math, tier breakdown, time-to-install, removal, regional, 6-Q FAQ |
| /lowes-vs-home-depot-carpet-installation/ | lowes vs home depot carpet | Side-by-side table, warranty, financing, promos, verdict, 8-Q FAQ |
| /lowes-carpet-installation-cost-calculator/ | lowes carpet installation cost | Line items, STAINMASTER pricing, $99 promo rules, 6-Q FAQ |
| /carpet-installation-cost-per-square-foot-2026/ | carpet cost per square foot 2026 | Labor vs installed, regional, fiber-by-fiber, 8-Q FAQ |
| /99-dollar-carpet-installation-near-me/ | $99 carpet installation | Promo calendar, fine print, local alternatives, 6-Q FAQ |
| /3-rooms-of-carpet-for-399-deals/ | 3 rooms carpet $399 | What's included/excluded, upcharge map, alternatives, 6-Q FAQ |
| /carpet-replacement-cost-calculator/ | carpet replacement cost | Removal+disposal, lifespan, signs to replace, 6-Q FAQ |
| /cost-to-carpet-a-whole-house/ | cost to carpet a 1500/2000 sq ft house | Per-sq-ft tiers, stairs add-on, financing, 6-Q FAQ |
| /multi-room-carpet-calculator/ | multi room carpet calculator | How to add rooms, waste math, 6-Q FAQ |
| /best-carpet-retailers-compared/ | best carpet retailers | Lowe's/HD/Empire/Costco/local matrix, 6-Q FAQ |
| /carpet-cost-and-installation-faq/ | carpet cost faq | 20+ Q&A topical hub |

Word target ≥1500 enforced via a check in `scripts/seo-review.ts`.

## 3. Complete, valid schemas

`SeoPageShell` already emits BreadcrumbList + Article + FAQPage. Add:
- **HowTo** for calculator pages ("How to estimate carpet cost")
- **WebApplication** on the homepage + main calculator page
- **Product / Offer** on Lowe's, Home Depot, $99 promo, $399 promo pages
- **ItemList** on retailer comparison page
- **Place / aggregateRating** removed (no real reviews — avoid spam)

All blocks injected via `SeoPageShell` props; `scripts/prerender.ts` already injects per-route. Verify with `scripts/seo-review.ts` JSON.parse loop.

## 4. Mobile UX pass

- Wrap every `<table>` in `<div className="overflow-x-auto">`
- Calculator components: full-width on `<640px`, sticky "Calculate" button
- Headings use `text-2xl md:text-3xl`, body `text-base leading-relaxed`
- Collapse FAQ into shadcn Accordion for mobile

## 5. Authority / link building

Add an `<AuthoritySources>` component rendered on every tool page with 3-5 dofollow outbound links per topic (HomeAdvisor, Angi, BLS, CRI, Floor Covering Weekly, Consumer Reports). Inbound: keep `RelatedCalculators` and add an in-prose contextual link to 2 sibling pages mid-article.

## 6. Prerender + vercel.json verification

- Run `npm run build` → `scripts/prerender.ts` → `scripts/seo-review.ts`
- Confirm `dist/<slug>/index.html` exists for all 22 routes with unique `<title>`, `<meta description>`, `<link canonical>`, OG/Twitter, JSON-LD, `<noscript><h1>`
- `vercel.json` rewrite `"/((?!.*\\.).*)"` already excludes paths with extensions, so prerendered `index.html` files inside slug folders are served as-is (rewrite only fires when no file matches). Add explicit `cleanUrls: true` + `trailingSlash: true` (already present) — no change needed but verified.
- Add a CI-style assert step at end of `seo-review.ts`: HTTP 200 + correct `<title>` when fetching each route locally via `vite preview`.

## 7. Files touched

- `src/components/SeoPageShell.tsx` — tool-first layout, HowTo/WebApp schema slots, AuthoritySources slot
- `src/components/AuthoritySources.tsx` — new
- `src/components/KeywordHighlight.tsx` — small helper for `<strong>` styling
- `src/pages/seo/index.tsx` — full content rewrite for all 16 pages, 1500+ words each
- `src/pages/Index.tsx` — same tool-first treatment on home
- `src/lib/routes.ts` — expand `aeo` to 6-8 Q&A per route (FAQPage schema source)
- `scripts/seo-review.ts` — add word-count + schema-validity assertions
- `scripts/prerender.ts` — inject HowTo/WebApplication blocks where applicable
- `vercel.json` — no functional change; reconfirm

## 8. Acceptance checks

- [ ] Calculator is the first interactive element on every tool page (above fold at 375px width)
- [ ] Each tool page ≥1500 words (review script asserts)
- [ ] Every page has unique title/description/canonical (review script asserts)
- [ ] FAQPage + BreadcrumbList + Article JSON-LD on every page; HowTo on calculator pages
- [ ] All 22 prerendered HTML files exist in `dist/` with correct meta
- [ ] Vercel deploy serves prerendered HTML to curl (no client JS executed)
- [ ] Lighthouse mobile ≥90 on `/carpet-installation-cost-calculator/`
