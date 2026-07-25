## Goal

Finish the `carpetcostcalculator.vercel.app` → `carpetcostcalc.site` migration and ship the SEO/AEO work driven by the latest Search Console export. End state: zero old-domain references anywhere (source + built `dist/`), self-referencing canonicals, valid schema on the new domain, clean sitemap/robots, CTR-rewritten titles/descriptions, Quick Answer + Key Takeaways blocks on every tool page, and a green `npm run seo:review`.

---

## 1. Domain sweep (source + build output)

- Grep the whole repo for `carpetcostcalculator.vercel.app` and every substring variant (`carpetcostcalculator`, `.vercel.app`) across `src/`, `public/`, `scripts/`, `index.html`, `vercel.json`, `README.md`, JSON-LD blocks, manifest, service worker (if any), `.env*`, image alt/URLs, and memory-referenced constants. Replace with `https://carpetcostcalc.site`.
- Re-run `npm run build` and grep `dist/` — must return 0 matches. Add a hard assertion in `scripts/seo-review.ts` that fails the build if any file under `dist/` contains the old host.

## 2. 301 redirects from the old Vercel host

- Add a host-based permanent redirect in `vercel.json`: any request whose `host` header is `carpetcostcalculator.vercel.app` → `https://carpetcostcalc.site/<same-path>` with status 301, single hop.
- Keep the existing in-app path aliases as 308 (already correct). Verify no chain: old-host `/calculator` should 301 straight to `https://carpetcostcalc.site/carpet-installation-cost-calculator/`, not via the aliases file.

## 3. Canonical + og:url audit

- Confirm every prerendered `dist/<slug>/index.html` has `<link rel="canonical" href="https://carpetcostcalc.site<path>">` matching its own route and a matching `og:url` / `twitter:url`.
- `scripts/seo-review.ts` already checks canonical per-route; extend it to also assert `og:url` equals canonical and that neither contains `vercel.app`.

## 4. Internal link audit

- Grep `src/` for `href=`, `to=`, and raw `https://` strings; ensure every internal link is a React Router `<Link to="/...">` with a path from `ROUTES`, not an absolute URL to either domain.
- Check `Header`, `Footer`, `QuickNavigation`, `RelatedCalculators`, `Hero`, `FAQ`, breadcrumb in `SeoPageShell`, and in-prose links inside `src/pages/seo/index.tsx`.
- Any absolute URL that must stay absolute (JSON-LD, OG) reads from `SITE_URL` — no hardcoded hosts.

## 5. Sitemap

- Regenerate `public/sitemap.xml` from `scripts/generate-sitemap.ts` using the new `SITE_URL`. Include only canonical indexable routes (drop aliases, policy pages that shouldn't be indexed if any, `NotFound`).
- Per the project's sitemap-lastmod policy: the current generator writes `today` for every entry, which is a non-page-specific fallback — remove `<lastmod>` from the generator entirely rather than shipping identical build-time dates on every URL.
- Validate the output parses as XML and every `<loc>` starts with `https://carpetcostcalc.site`.

## 6. robots.txt

- `public/robots.txt` already points `Sitemap:` at the new domain — verify no stray references, leave crawl rules unchanged.

## 7. Structured data audit

- Walk every JSON-LD emitter: `index.html` (Organization, WebSite, SearchAction), `scripts/prerender.ts` (BreadcrumbList, Article), `SeoPageShell.tsx` (BreadcrumbList, Article, FAQPage, HowTo, WebApplication).
- Ensure every `url`, `@id`, `logo`, `image`, `mainEntityOfPage`, `publisher.logo`, and `BreadcrumbList.item` uses `SITE_URL` — no literal hosts.
- Assert FAQ question uniqueness across pages (no duplicate `Question.name`) via `seo-review.ts`.

## 8. Metadata / social / manifest

- `index.html`: title, description, og:*, twitter:*, canonical, JSON-LD all on new domain.
- Check for `site.webmanifest` / `manifest.json`, favicon links, `apple-touch-icon`, `og:image`, `twitter:image` — all absolute URLs must be `https://carpetcostcalc.site/...`.
- If no manifest exists, don't add one.

## 9. Search Console-driven CTR + content

Parse the attached XLSX to get the current top queries and impressions. Then, using that data:

- Rewrite per-route `title` (50–60 chars) and `description` (145–160 chars) in `src/lib/routes.ts` to lead with the highest-impression query for that page. Enforce uniqueness across all routes via `seo-review.ts`.
- Add two new components mounted in `SeoPageShell` on every tool page:
  - `QuickAnswer` — 40–60-word direct answer under H1 (featured-snippet target). Copy lives in `routes.ts` as `quickAnswer`.
  - `KeyTakeaways` — 4–6 bullet fact summary (GEO/AEO friendly).
- Expand `aeo` Q&A in `routes.ts` to 8–15 unique entries per major page, worded to match GSC queries (stairs counts, 10×12 / 10×10 / 12×15 room math, Home Depot vs Lowe's pricing, $99 install, 3-rooms-$399, per-sq-ft install cost).
- Extend `LongFormContent` sections for the highest-impression pages with worked examples and regional pricing where the data supports it. No new pages, no blog posts.

## 10. Indexing hygiene

- Ensure every route in `ROUTES` is linked from at least two other pages (Header/Footer/RelatedCalculators + one in-prose link) — no orphans.
- Add 2 contextual sibling-calculator links per tool page inside prose, with descriptive anchor text.
- Confirm `NotFound`, policy pages, and internal-only routes are excluded from the sitemap and carry `noindex` where appropriate.
- Verify prerender still emits unique `<title>`/`<meta description>`/canonical per route (no duplicates) via `seo-review.ts`.

## 11. Final verification

Extend `scripts/seo-review.ts` to also assert:
- No file in `dist/` contains `carpetcostcalculator.vercel.app`.
- No two routes share `title`, `description`, or any FAQ `question`.
- Every tool route has a non-empty `quickAnswer` and at least 4 `keyTakeaways`.

Then run:

```text
npm run build
npm run seo:review
```

Both must pass. Report the checklist in the final message:

- Zero old-domain references (grep proof from `dist/`)
- Old-host → new-host 301 configured in `vercel.json`
- Canonicals + og:url self-referencing on new domain (per-route count)
- Sitemap regenerated, only indexable URLs, all on new domain
- robots.txt clean
- Structured data validated
- Metadata / social / manifest updated
- CTR titles + descriptions shipped (per-route diff summary)
- QuickAnswer + KeyTakeaways + expanded FAQ live on all tool pages
- `npm run seo:review` green

## Files touched

- `src/lib/routes.ts` — rewrites, `quickAnswer`, `keyTakeaways`, expanded `aeo`
- `src/components/QuickAnswer.tsx`, `src/components/KeyTakeaways.tsx` — new
- `src/components/SeoPageShell.tsx` — mount new blocks
- `src/pages/seo/index.tsx`, `src/components/LongFormContent.tsx` — targeted content extensions
- `src/pages/Index.tsx` — pass new props for home
- `index.html` — final sweep of URLs / JSON-LD
- `scripts/prerender.ts`, `scripts/generate-sitemap.ts`, `scripts/seo-review.ts` — new-domain + uniqueness + `dist/` grep + drop `<lastmod>`
- `public/sitemap.xml` (regenerated), `public/robots.txt` (verify)
- `vercel.json` — host-based 301

## Out of scope (honest)

- DNS/registrar changes, GSC property verification for `carpetcostcalc.site`, and submitting the "Change of Address" in Search Console must be done by you in the Google UI — I can't do those from the sandbox. I'll give you the exact clicks after deploy.
