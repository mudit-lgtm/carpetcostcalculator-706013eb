## SEO + Discoverability Overhaul Plan

### Top SC keywords (last 28 days, from your upload)

"carpet installation near me" (163 imp, pos 2.16), "carpet sales near me" (93, 2.11), "3 rooms of carpet for $399" (110, 10.9), "lowes carpet install" (34, 2.09), "how much to carpet a 20x20 room" (215, 4.05), "how much to carpet 13 stairs" (98, 6.0), "lowe's carpet installation cost", "home depot carpet cost calculator", "how much to carpet a 10x12 room", "carpet cost per square foot", "labor cost to install carpet per square foot", "$99 carpet installation", "cheap carpet installation near me". These shape new pages and metadata.

Also: 6 "Pages" in GSC are all `#calculator`, `#stair-carpet-calculator`, `#comparison-tool`, `#retailers`, `#faq` — Google treats hashes as the same URL, so they get 0 clicks. We'll convert those to real routes with proper redirects.

---

### 1 — Pre-rendering for Vercel (real HTML for Google/ChatGPT/Perplexity)

- Add `vite-plugin-prerender-spa` (or `vite-plugin-ssg` style: `vite-plugin-prerender`) so each route ships as static HTML at build time. Output: `dist/index.html`, `dist/calculator/index.html`, `dist/13-stairs/index.html`, etc.
- Wrap app in `react-helmet-async` so each page emits its own `<title>`, description, canonical, Open Graph, Twitter, and route-scoped JSON-LD into the static HTML.

### 2 — vercel.json (rewrites, redirects, headers)

Create `vercel.json`:

- 301 redirects from old hash URLs to new clean routes:
  - `/#calculator` → `/calculator/`
  - `/#stair-carpet-calculator` → `/stairs/`
  - `/#multi-room` → `/multi-room/`
  - `/#comparison-tool` → `/lowes-vs-home-depot/`
  - `/#retailers` → `/retailers/`
  - `/#faq` → `/faq/`
  *(Note: hash fragments aren't sent to the server, so we'll also add JS in `App.tsx` to detect `location.hash` on load and `router.navigate` to the new path. This makes existing Google-indexed hash links work.)*
- SPA fallback rewrite (`/(.*)` → `/index.html`) only for routes without a prerendered file.
- Cache headers: `Cache-Control: public, max-age=0, must-revalidate` for HTML, `immutable, max-age=31536000` for `/assets/*`.
- Security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.

### 3 — New route pages (targeting top GSC + opportunity keywords)

Each is a real `/path/` route with prerendered HTML, unique H1, schema, and a deep-link to the matching tool:


| Route                           | Target keyword (impressions / position)                                                           |
| ------------------------------- | ------------------------------------------------------------------------------------------------- |
| `/calculator/`                  | hub for "carpet cost calculator"                                                                  |
| `/stairs/`                      | "how much to carpet 13 stairs" (98 imp), "how much to carpet stairs" (72)                         |
| `/10x12-room/`                  | "how much does it cost to carpet a 10x12 room" (93)                                               |
| `/12x12-room/`                  | "how much to carpet a 12x12 room"                                                                 |
| `/15x15-room/`                  | "how much to carpet a 15x15 room"                                                                 |
| `/20x20-room/`                  | "how much to carpet a 20x20 room" (215 imp)                                                       |
| `/lowes-vs-home-depot/`         | "lowe's carpet installation cost" (52), "carpet calculator home depot" (40)                       |
| `/lowes-carpet-installation/`   | "lowes carpet install" (34, pos 2 — easy CTR win)                                                 |
| `/installation-cost-per-sq-ft/` | "carpet installation cost per square foot", "labor cost to install carpet per square foot"        |
| `/cheap-carpet-installation/`   | "$99 carpet installation" (11), "cheap carpet installation near me" (9), "affordable carpet" (14) |
| `/3-rooms-carpet-399/`          | "3 rooms of carpet for $399" (110 imp)                                                            |
| `/replace-carpet-cost/`         | "carpet replacement cost calculator" (13), "how to replace carpet" (10)                           |
| `/whole-house/`                 | "1500 sq ft", "2000 sq ft" cost queries                                                           |
| `/faq/`                         | move existing FAQ to its own page                                                                 |


Each page = ~600-1000 words of unique content + the relevant calculator embedded + internal links + FAQ schema. AdSense + Adsterra slots reused (ad density unchanged so AdSense approval safe). with adding all pages in proper navigation

### 4 — Per-page metadata (react-helmet-async)

- Unique `<title>` (≤60 chars) and `<meta description>` (≤160) per route.
- Per-route `og:title`, `og:description`, `og:url`, `og:image`, `twitter:card` so LinkedIn/Slack/WhatsApp/X show unique previews.
- Per-route canonical (and remove the hard-coded canonical from `index.html`).
- Per-route JSON-LD: `Article` + `BreadcrumbList` + `FAQPage` (route-specific).
- Keep sitewide Organization/WebApplication schema in `index.html`.

### 5 — Sitemap + robots

- Replace static `public/sitemap.xml` with `scripts/generate-sitemap.ts` (predev/prebuild hook) listing every real route with proper `<lastmod>`/`<priority>`. Domain: `https://carpetcostcalculator.vercel.app`.
- Update `robots.txt` to point at the new sitemap.

### 6 — Optimize existing homepage

- Tighten H1 to include top intent: "Carpet Installation Cost Calculator — Free 2026 Estimator (US)".
- Add internal-link grid above the fold linking to the new room/stair pages (helps both users and crawl depth).
- Add semantic `<article>`/`<section>` wrappers and ensure single H1, correct H2/H3 hierarchy.
- Audit and fix `alt` text on every `<img>`.

### 7 — Remove Lovable branding (keep platform required bits)

- Rewrite `README.md` to a project-specific readme.
- Remove the "Edit with Lovable" badge via `set_badge_visibility(true)` (requires Pro).
- **Keep** `lovable-tagger` in devDependencies — it's dev-only, doesn't ship to production, and removing it breaks the editor.
- **Keep** AdSense + Adsterra + Search Console verification file (`googlec82d6afc7dc0824a.html`) + `ads.txt` exactly as they are.

### 8 — Vercel deployment fix

- Add `vercel.json` with `framework: "vite"`, `outputDirectory: "dist"`, `buildCommand: "npm run build"`. (Most common Vercel build failure on Vite + Lovable repos is missing build/output config or the prerender plugin failing — we'll verify a clean `npm run build` locally before publishing.)
- Add `.npmrc` with `legacy-peer-deps=true` to avoid peer-dep install failures on Vercel.

### 9 — Pre-publish review

- Run the SEO Review (covers metadata, headings, alt text, canonical, OG, robots, sitemap) and fix every actionable finding before publishing.

---

### Technical / file-level changes


| File                          | Change                                                                                                                                                                                              |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`                | add `react-helmet-async`, `vite-plugin-prerender` (or equivalent)                                                                                                                                   |
| `vite.config.ts`              | wire prerender plugin with route list                                                                                                                                                               |
| `src/main.tsx`                | wrap `<App>` in `<HelmetProvider>`                                                                                                                                                                  |
| `src/App.tsx`                 | add new routes; add hash→path migration effect                                                                                                                                                      |
| `src/pages/*.tsx`             | new page components (Stairs, Room10x12, Room12x12, Room15x15, Room20x20, LowesVsHomeDepot, LowesInstallation, CostPerSqFt, CheapInstall, ThreeRooms399, ReplaceCarpet, WholeHouse, FAQ, Calculator) |
| `src/components/SEO.tsx`      | shared Helmet wrapper (title, desc, canonical, OG, JSON-LD)                                                                                                                                         |
| `index.html`                  | remove route-specific meta/canonical (kept only sitewide), keep AdSense/Adsterra/GSC tags untouched                                                                                                 |
| `vercel.json`                 | NEW — redirects, rewrites, headers, build config                                                                                                                                                    |
| `.npmrc`                      | NEW — `legacy-peer-deps=true`                                                                                                                                                                       |
| `scripts/generate-sitemap.ts` | NEW — generates sitemap from route list                                                                                                                                                             |
| `public/sitemap.xml`          | regenerated by script                                                                                                                                                                               |
| `public/robots.txt`           | minor update (sitemap line)                                                                                                                                                                         |
| `README.md`                   | rewrite, remove Lovable references                                                                                                                                                                  |


Existing FlagshipCalculator, StairCalculatorSection, MultiRoomCalculator, etc. **stay unchanged** — they are simply embedded in the new pages.

---

### Open questions before I build

1. The badge removal and some prerender plugins need a Pro plan / paid action — OK to skip badge removal if you're not on Pro? no
2. Do you want me to also pull live Semrush keyword opportunities (slower, costs API calls) or proceed with the GSC keywords I already have above? GSC alone is plenty of signal for the new pages. no

If you're good with this scope I'll implement it after you approve.