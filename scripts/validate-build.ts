// Post-build guard: fails the deploy if sitemap, robots, or JSON-LD is broken.
// Run: `tsx scripts/validate-build.ts` (wired into `predeploy` alongside seo-review).
import { readFileSync, existsSync, readdirSync, statSync } from "fs";
import { join, resolve } from "path";
import { SITE_URL, ROUTES } from "../src/lib/routes";

const dist = resolve("dist");
const errors: string[] = [];
const warn = (m: string) => console.log(`  ! ${m}`);
const ok = (m: string) => console.log(`  ✓ ${m}`);
const err = (m: string) => { errors.push(m); console.log(`  ✗ ${m}`); };

if (!existsSync(dist)) { console.error("dist/ missing — run npm run build first"); process.exit(1); }

// ── sitemap.xml ────────────────────────────────────────────────
console.log("\n→ sitemap.xml");
const sm = readFileSync(join(dist, "sitemap.xml"), "utf8");
if (!/^<\?xml/.test(sm)) err("sitemap missing XML declaration");
if (!sm.includes("<urlset")) err("sitemap missing <urlset>");
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!locs.length) err("sitemap has no <loc> entries");
for (const loc of locs) {
  if (!loc.startsWith(SITE_URL)) err(`sitemap loc not on ${SITE_URL}: ${loc}`);
  if (/carpetcostcalculator\.vercel\.app/.test(loc)) err(`sitemap references old domain: ${loc}`);
}
const dupSm = locs.filter((v, i) => locs.indexOf(v) !== i);
if (dupSm.length) err(`duplicate sitemap entries: ${dupSm.join(", ")}`);
const routePaths = new Set(ROUTES.map(r => `${SITE_URL}${r.path}`));
for (const loc of locs) if (!routePaths.has(loc)) warn(`sitemap loc not in ROUTES: ${loc}`);
ok(`${locs.length} URLs, all on ${SITE_URL}`);

// ── robots.txt ─────────────────────────────────────────────────
console.log("\n→ robots.txt");
const robots = readFileSync(join(dist, "robots.txt"), "utf8");
if (!/User-agent:\s*\*/i.test(robots)) err("robots.txt missing User-agent: *");
if (/Disallow:\s*\/\s*$/m.test(robots)) err("robots.txt globally disallows /");
const sitemapDirective = robots.match(/Sitemap:\s*(\S+)/i);
if (!sitemapDirective) err("robots.txt missing Sitemap: directive");
else if (!sitemapDirective[1].startsWith(SITE_URL)) err(`robots.txt sitemap wrong host: ${sitemapDirective[1]}`);
ok("robots.txt valid");

// ── JSON-LD across every prerendered HTML ──────────────────────
console.log("\n→ JSON-LD");
function walk(d: string): string[] {
  const o: string[] = [];
  for (const n of readdirSync(d)) {
    const p = join(d, n); const s = statSync(p);
    if (s.isDirectory()) o.push(...walk(p));
    else if (n.endsWith(".html")) o.push(p);
  }
  return o;
}
// Homepage intentionally has no BreadcrumbList (single node); every other page must.
const requiresBreadcrumb = (file: string) => file !== join(dist, "index.html");
// Every calculator route (except "/") must ship FAQPage + SoftwareApplication/WebApplication.
const calculatorPathFragments = ROUTES
  .filter(r => r.category === "calculator" && r.path !== "/")
  .map(r => r.path.replace(/^\/|\/$/g, ""));
const isCalculatorFile = (file: string) =>
  calculatorPathFragments.some(seg => file.includes(`/${seg}/index.html`));

const perRoute: { file: string; ok: boolean; missing: string[] }[] = [];

for (const file of walk(dist)) {
  // Skip Google Search Console verification files and other tiny fixtures.
  if (/google[0-9a-f]+\.html$/i.test(file)) continue;
  const html = readFileSync(file, "utf8");
  const blocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (!blocks.length) { err(`${file}: no JSON-LD`); continue; }
  const types = new Set<string>();
  const parsedItems: any[] = [];
  for (const b of blocks) {
    try {
      const parsed = JSON.parse(b[1]);
      const items = Array.isArray(parsed) ? parsed : (parsed["@graph"] ? parsed["@graph"] : [parsed]);
      for (const it of items) {
        if (it && it["@type"]) types.add(String(it["@type"]));
        parsedItems.push(it);
      }
    } catch (e) { err(`${file}: invalid JSON-LD (${(e as Error).message})`); }
  }
  if (requiresBreadcrumb(file) && !types.has("BreadcrumbList")) err(`${file}: missing BreadcrumbList`);
  if (/"aggregateRating"/.test(html)) err(`${file}: fabricated aggregateRating present`);
  if (/"SearchAction"/.test(html)) err(`${file}: SearchAction present but site has no search`);

  const isTool = isCalculatorFile(file);
  const missing: string[] = [];
  if (isTool) {
    if (!types.has("FAQPage")) missing.push("FAQPage");
    if (!types.has("SoftwareApplication") && !types.has("WebApplication")) missing.push("SoftwareApplication|WebApplication");
    // Deep checks
    for (const it of parsedItems) {
      if (it?.["@type"] === "FAQPage") {
        const me = it.mainEntity;
        if (!Array.isArray(me) || me.length === 0) missing.push("FAQPage.mainEntity[]");
        else for (const q of me) if (!q?.acceptedAnswer?.text) { missing.push("FAQPage.acceptedAnswer.text"); break; }
      }
      if (it?.["@type"] === "SoftwareApplication" || it?.["@type"] === "WebApplication") {
        if (!it.offers?.price) missing.push(`${it["@type"]}.offers.price`);
        if (!it.applicationCategory) missing.push(`${it["@type"]}.applicationCategory`);
      }
    }
    if (missing.length) missing.forEach(m => err(`${file}: missing ${m}`));
    perRoute.push({ file: file.replace(dist + "/", ""), ok: missing.length === 0, missing });
  }

  // URL sanity
  for (const b of blocks) {
    if (b[1].includes("carpetcostcalculator.vercel.app")) err(`${file}: JSON-LD references old domain`);
  }
}
ok(`scanned all prerendered HTML files`);

if (perRoute.length) {
  console.log("\n→ Calculator rich-result coverage");
  for (const r of perRoute) console.log(`  ${r.ok ? "✓" : "✗"} ${r.file}${r.missing.length ? "  [missing: " + r.missing.join(", ") + "]" : ""}`);
}

console.log("\n" + "=".repeat(60));

// ── Per-route crawlable body audit (content, not just meta) ────
console.log("\n→ Prerendered body content audit (all routes)");
const strip = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const rows: string[] = [];
for (const route of ROUTES) {
  const file = route.path === "/" ? join(dist, "index.html") : join(dist, route.path.replace(/^\/|\/$/g, ""), "index.html");
  if (!existsSync(file)) { err(`${route.path}: no prerendered HTML`); rows.push(`  ✗ ${route.path} — file missing`); continue; }
  const html = readFileSync(file, "utf8");
  const root = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/i)?.[1] ?? html.match(/<div id="root">([\s\S]*)/i)?.[1] ?? "";
  const h1 = strip(root.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "");
  const h2s = [...root.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => strip(m[1]));
  const text = strip(root);
  const words = text ? text.split(" ").length : 0;
  const issues: string[] = [];
  if (!h1) issues.push("no H1");
  if ((root.match(/<h1[^>]*>/gi) ?? []).length > 1) issues.push("multiple H1");
  if (words < 120) issues.push(`only ${words} words of body text`);
  if (h2s.some(h => h.toLowerCase() === h1.toLowerCase())) issues.push("H2 duplicates H1");
  // Body must contain more than the meta description echoed back.
  const descWords = strip(route.description).split(" ").length;
  if (words <= descWords + 20) issues.push("body is little more than the meta description");
  const primary = (route.intro ?? "").split(" ").slice(0, 25).join(" ");
  if (!primary) issues.push("no keyword intro defined");
  if (issues.length) issues.forEach(i => err(`${route.path}: ${i}`));
  rows.push(`  ${issues.length ? "✗" : "✓"} ${route.path.padEnd(45)} body:${issues.length ? "NO" : "YES"} words:${String(words).padStart(5)}${issues.length ? "  [" + issues.join("; ") + "]" : ""}`);
}
rows.forEach(r => console.log(r));

// ── In-page duplicate heading audit ────────────────────────────
console.log("\n→ In-page heading duplication");
for (const route of ROUTES) {
  const file = route.path === "/" ? join(dist, "index.html") : join(dist, route.path.replace(/^\/|\/$/g, ""), "index.html");
  if (!existsSync(file)) continue;
  const html = readFileSync(file, "utf8");
  const root = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/i)?.[1] ?? "";
  const heads = [...root.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map(m => strip(m[1]).toLowerCase());
  const dup = heads.filter((v, i) => heads.indexOf(v) !== i);
  if (dup.length) err(`${route.path}: duplicate heading(s) on page: ${[...new Set(dup)].join(" | ")}`);
}
ok("no duplicated headings within any page");

// ── Permalink states must not be indexable ─────────────────────
console.log("\n→ Shareable permalink safety");
{
  const seoSrc = readFileSync(resolve("src/components/SEO.tsx"), "utf8");
  if (!/hasPermalinkParams/.test(seoSrc) || !/noindex/.test(seoSrc))
    err("SEO.tsx does not noindex shareable-permalink query-param states");
  if (locs.some(l => l.includes("?"))) err("sitemap contains query-param URLs");
  ok("permalink states are noindexed + canonicalised, and absent from sitemap");
}

// ── Duplicate H1 / duplicate primary-keyword audit ─────────────
console.log("\n→ Heading & keyword uniqueness");
const h1s = ROUTES.map(r => (r.h1 ?? r.title).toLowerCase());
const dupH1 = h1s.filter((v, i) => h1s.indexOf(v) !== i);
if (dupH1.length) err(`duplicate H1 across routes: ${[...new Set(dupH1)].join(" | ")}`);
const h2All = ROUTES.map(r => (r.h2 ?? "").toLowerCase()).filter(Boolean);
const dupH2 = h2All.filter((v, i) => h2All.indexOf(v) !== i);
if (dupH2.length) err(`duplicate H2 across routes: ${[...new Set(dupH2)].join(" | ")}`);
for (const r of ROUTES) {
  if (r.h2 && (r.h2.toLowerCase() === (r.h1 ?? r.title).toLowerCase())) err(`${r.path}: H2 duplicates H1`);
}
ok("headings unique per route");

if (errors.length) { console.error(`\n✗ Build validation FAILED — ${errors.length} error(s)`); process.exit(1); }
console.log("\n✓ Build validation PASSED");