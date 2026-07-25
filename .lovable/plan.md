## Goal

Migrate the site from `carpetcostcalculator.vercel.app` → `carpetcostcalc.site` with zero references to the old domain, then apply an SEO/AEO/GEO pass driven by the Search Console data you shared (stairs, room-size, Home Depot/Lowe's, installation-cost queries). Ship 301 redirects, updated canonicals/schema/sitemap/robots, Quick Answer + Key Takeaways blocks on every tool page, CTR-rewritten titles and descriptions, and expanded unique FAQs per page.

---

## 1. Domain migration to `carpetcostcalc.site`

Single source of truth: `SITE_URL` in `src/lib/routes.ts`.

- Change `SITE_URL` to `https://carpetcostcalc.site`.
- Grep the whole repo for `carpetcostcalculator.vercel.app` and replace every occurrence (comments, `vercel.json`, `robots.txt`, `sitemap.xml`, prerender/seo-review scripts, JSON-LD blocks, OG/Twitter tags, memory notes referenced in code).
- Update `index.html` static tags (`og:url`, `twitter:url`, canonical fallback, JSON-LD Organization/WebSite/SearchAction, `logo`, `@id`).
- Verify prerender output uses new domain by re-running `npm run build` and grepping `dist/` for the old host — must return 0 matches.

## 2. 301 redirects from the old Vercel host to the new domain

Vercel serves both hostnames until DNS cuts over. Add a host-based permanent redirect in `vercel.json` so any hit on `carpetcostcalculator.vercel.app/*` 301s to `carpetcostcalc.site/*` on the same path (no chains, no loops). Keep existing in-app path aliases (`/calculator` → `/carpet-installation-cost-calculator/` etc.) as 308 as they already are.

## 3. Sitemap + robots

- Regenerate `public/sitemap.xml` from `scripts/generate-sitemap.ts` using the new `SITE_URL`. Only canonical, indexable URLs — drop any that are only reachable via redirect. Keep `<lastmod>` as-is (see project sitemap-lastmod policy) unless we're touching page content, in which case update those specific rows only.
- `public/robots.txt`: replace the `Sitemap:` line with `https://carpetcostcalc.site/sitemap.xml`. Leave crawl rules unchanged.

## 4. Structured data audit

Update every JSON-LD block (in `SeoPageShell`, `scripts/prerender.ts`, `index.html`) so `url`, `@id`, `logo`, `image`, `mainEntityOfPage`, `publisher.logo`, `Organization`, `WebSite`, `WebApplication`, `SearchAction`, `BreadcrumbList`, `FAQPage` all reference the new domain. Validate FAQPage uniqueness — no duplicate `Question.name` across pages after step 6.

## 5. CTR-focused titles and meta descriptions (data-driven)

Rewrite per-route `title` / `description` in `src/lib/routes.ts` targeting the actual GSC queries you shared. Constraints: title 50–60 chars, description 145–160 chars, primary keyword up front, "Free" + "2026" where natural, unique across all pages.

Priority rewrites:
- Home → cluster: `carpet cost calculator`, `carpet estimate`, `carpet price calculator`
- `/stair-carpet-calculator/` → `how much to carpet stairs`, `13 stairs`, `cost to carpet stairs home depot`
- `/carpet-installation-cost-calculator/` → `carpet installation cost calculator`, `cost to install carpet`
- `/multi-room-carpet-calculator/`, `/cost-to-carpet-a-whole-house/`, `/lowes-vs-home-depot-carpet-installation/`, `/best-carpet-retailers-compared/`, `/10x12-room-carpet-cost/`, `/lowes-carpet-installation-cost-calculator/`, `/carpet-installation-cost-per-square-foot-2026/` — matched to their query clusters.

## 6. AEO / GEO on-page blocks

Add two reusable components and mount them via `SeoPageShell` on every tool page:

- `QuickAnswer` — 40–60 word direct answer immediately below the H1 (snippet target). Data lives in `src/lib/routes.ts` next to each route as `quickAnswer: string`.
- `KeyTakeaways` — 4–6 bullet fact summary (GEO-friendly).

Existing `AeoBlock` (Q&A) stays. Expand `aeo` in `routes.ts` to 8–15 unique Q&A per major page (no cross-page duplicates). Add `HowTo` JSON-LD on calculator pages (already scaffolded in shell) where a real step list applies.

## 7. Thin-content expansion targeted at real queries

Extend `LongFormContent` sections for the high-impression pages to cover the intents GSC shows:
- Stair calc: 10 / 13 / 15 stair math, pie/winder, home-depot pricing note, metres conversion.
- Installation cost calc: labor vs material vs padding vs removal, regional table, room-size worked examples (10×10, 10×12, 12×12, 12×15).
- Retailer/Lowe's/HD pages: side-by-side pricing, install fee, warranty, financing, disclaimers that prices vary by ZIP.
- Room-size pages: add worked examples table, per-tier pricing, waste %.

No new pages; no blog posts.

## 8. Internal linking + navigation

- Header/Footer: confirm every link uses the new absolute-safe React Router `<Link>` (already done); no anchors point at the old host.
- Add contextual in-prose links (2 sibling calculators per page) with descriptive anchor text — no "click here".
- Keep `RelatedCalculators` on every tool page.

## 9. Core Web Vitals quick wins

Scope limited to safe changes only:
- Add `loading="lazy"` + explicit width/height to any non-hero `<img>` missing them.
- Preload the primary font if self-hosted; otherwise skip.
- Confirm no CLS from ad slots (Adsterra was removed; AdSense containers already have reserved height — verify).

## 10. Pre-publish verification

Extend `scripts/seo-review.ts` to fail the build if any file in `dist/` contains `carpetcostcalculator.vercel.app`, if any route is missing `QuickAnswer`, or if any two pages share a title/description/FAQ question. Then:

```text
npm run build         # runs prerender
npm run seo:review    # asserts new-domain-only + uniqueness + word counts
```

## Files touched

- `src/lib/routes.ts` — SITE_URL, per-route title/description rewrites, quickAnswer, keyTakeaways, expanded aeo
- `src/components/QuickAnswer.tsx`, `src/components/KeyTakeaways.tsx` — new
- `src/components/SeoPageShell.tsx` — mount QuickAnswer + KeyTakeaways
- `src/pages/seo/index.tsx`, `src/pages/Index.tsx` — pass new props, extend copy
- `src/components/LongFormContent.tsx` — targeted content extensions
- `index.html` — sitewide JSON-LD + OG/Twitter URLs
- `scripts/prerender.ts`, `scripts/generate-sitemap.ts`, `scripts/seo-review.ts` — new domain + assertions
- `public/robots.txt`, `public/sitemap.xml` (regenerated)
- `vercel.json` — host-based 301 from old Vercel domain

## Acceptance

- `rg carpetcostcalculator.vercel.app` returns 0 results in `src/`, `public/`, `scripts/`, `index.html`, `vercel.json`, and `dist/` after build.
- Every prerendered `dist/<slug>/index.html` has unique title, description, canonical (`https://carpetcostcalc.site...`), FAQPage JSON-LD, and a visible Quick Answer block.
- Old `carpetcostcalculator.vercel.app/<path>` responds 301 → `carpetcostcalc.site/<path>` (verified via `curl -I` after deploy).
- `npm run seo:review` passes.

## Out of scope (call out honestly)

- DNS/registrar setup, GSC property verification for the new domain, and the "Change of Address" tool submission must be done by you in the Google Search Console UI — I can't do those from the sandbox. I'll tell you exactly which steps to click after deploy.
