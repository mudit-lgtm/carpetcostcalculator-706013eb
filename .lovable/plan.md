
## 1. Fix "pages open scrolled to footer" (route scroll)

Add a `ScrollToTop` component in `src/App.tsx` that listens to `useLocation()` and calls `window.scrollTo(0,0)` on every pathname change. Cause: React Router preserves scroll position, so navigating from a long page lands the next page mid-scroll — looks like it "opens from the footer".

## 2. Make each calculator page functionally distinct

Right now `FlagshipCalculator` is embedded identically on 8 pages. Extend it with a `preset` prop so each page renders a scoped variant with different defaults, labels, and computed line items — same math engine, page-specific UX:

| Route | Preset | What changes |
|---|---|---|
| `/carpet-installation-cost-calculator/` | `standard` | Default |
| `/carpet-installation-cost-per-square-foot/` | `perSqFt` | Input = total sq ft only; output emphasises $/sq ft breakdown |
| `/carpet-replacement-cost-calculator/` | `replacement` | Removal + haul-away toggled ON by default; adds "old carpet disposal" line |
| `/lowes-carpet-installation-cost-calculator/` | `lowes` | Locks labor rate to Lowe's 2026 band ($0.50–$2.00/sq ft), shows "STAINMASTER $99 install" badge |
| `/99-dollar-carpet-installation-near-me/` | `promo99` | Flat $99 install line, carpet-only material calc, promo eligibility notice |
| `/3-rooms-of-carpet-for-399-deals/` | `deal399` | 3-room input grid, flat $399 install cap, per-room sqft breakdown |
| `/commercial-carpet-installation-cost/` | `commercial` | Commercial pricing tiers ($2.50–$7/sq ft), glue-down/tile toggle |
| `/carpet-vs-hardwood-flooring-cost/` | `compare` | Side-by-side carpet vs hardwood totals |
| `/carpet-padding-cost-guide/` | `padding` | Pad-only calc: density × sqft × price |

`WholeHousePage` and `MultiRoomPage` both use `MultiRoomCalculator` — add a `mode="whole-house"` prop to WholeHouse that seeds 5 typical rooms (LR, 3 BR, hall) so it's obviously different from the empty multi-room start.

Callsites in `src/pages/seo/index.tsx` change from `<FlagshipCalculator />` to `<FlagshipCalculator preset="lowes" />` etc. No math changes to existing default behavior.

## 3. Remove `2026` from slug

- Rename route path `/carpet-installation-cost-per-square-foot-2026/` → `/carpet-installation-cost-per-square-foot/` in `src/lib/routes.ts`.
- Update every internal link (`Header.tsx`, `Footer.tsx`, `ContextualLinks.tsx`, related-slug arrays, `scripts/validate-build.ts` tool-regex).
- Add old path to `LEGACY_SLUG_MAP` and 308 redirect in `vercel.json` so indexed URL keeps equity.
- Sitemap regenerates from `ROUTES` — no manual sitemap edit needed.
- Update title/description/H1 to drop the year token.

## 4. Contact form on `/contact/`

Add a real form to `src/pages/policy/index.tsx` `ContactPage` using react-hook-form + zod (already in deps): name, email, subject, message with client-side validation and length limits. On submit, open a `mailto:` with prefilled body (no backend). Show a shadcn `toast` on success. Preserves current static-site model; no Cloud needed.

## 5. Automated JSON-LD validator (extend existing)

`scripts/validate-build.ts` already scans all prerendered HTML. Extend:
- For every calculator route (derive list from `ROUTES` where `category === "calculator"` and path !== `/`), require both `FAQPage` AND (`SoftwareApplication` OR `WebApplication`) — currently a warn, promote to error.
- Add checks: FAQPage `mainEntity` non-empty, each Question has an `acceptedAnswer.text`; SoftwareApplication has `offers.price`, `applicationCategory`, `aggregateRating`.
- Print a per-route pass/fail table so failures are obvious in CI.
- Wired to `predeploy` already — no extra glue.

## 6. Verification

After edits, run `npm run build && tsx scripts/validate-build.ts && tsx scripts/seo-review.ts`. Then Playwright-drive each of the 9 preset routes at `http://localhost:8080` to click "Calculate" and screenshot, confirming the calculators render distinct outputs (different labels/line items) rather than identical widgets.

## Technical notes

- No changes to `SITE_URL`, sitemap generator shape, or prerender logic beyond the new route slug.
- `FlagshipCalculator` refactor is additive (default preset = current behaviour), so untouched pages keep working.
- Contact form stays client-side; no secrets, no API. If you want real inbox delivery later we can add a Cloud edge function — say the word.
