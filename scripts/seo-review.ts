// One-click SEO pre-publish review.
// Run after `npm run build`: `tsx scripts/seo-review.ts`
// Validates per-route metadata, headings, canonical, OG, Twitter, JSON-LD,
// and verifies every ROUTES entry produced a real prerendered HTML file.
import { readFileSync, existsSync } from "fs";
import { join, resolve } from "path";
import { ROUTES, SITE_URL } from "../src/lib/routes";

const dist = resolve("dist");
if (!existsSync(dist)) {
  console.error("✗ dist/ missing — run `npm run build` first");
  process.exit(1);
}

type Issue = { route: string; level: "error" | "warn"; msg: string };
const issues: Issue[] = [];
const ok = (r: string, m: string) => console.log(`  ✓ ${r}  ${m}`);

function check(routePath: string) {
  const file = routePath === "/"
    ? join(dist, "index.html")
    : join(dist, routePath.replace(/^\/|\/$/g, ""), "index.html");
  const route = ROUTES.find(r => r.path === routePath)!;
  console.log(`\n→ ${routePath}`);
  if (!existsSync(file)) {
    issues.push({ route: routePath, level: "error", msg: `prerender file missing: ${file}` });
    console.log(`  ✗ FILE MISSING`);
    return;
  }
  const html = readFileSync(file, "utf8");

  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || titleMatch[1].trim() !== route.title) {
    issues.push({ route: routePath, level: "error", msg: `title mismatch (got "${titleMatch?.[1] ?? "none"}")` });
  } else ok(routePath, `title (${titleMatch[1].length} chars)`);

  const desc = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  if (!desc || desc[1] !== route.description) {
    issues.push({ route: routePath, level: "error", msg: "description missing/wrong" });
  } else ok(routePath, `description (${desc[1].length} chars)`);

  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  const expectedCanonical = `${SITE_URL}${routePath}`;
  if (!canonical || canonical[1] !== expectedCanonical) {
    issues.push({ route: routePath, level: "error", msg: `canonical wrong (${canonical?.[1] ?? "missing"})` });
  } else ok(routePath, "canonical");

  const og = ["og:title","og:description","og:url","og:image","og:type"];
  for (const k of og) {
    if (!html.includes(`property="${k}"`)) issues.push({ route: routePath, level: "warn", msg: `missing ${k}` });
  }
  const tw = ["twitter:card","twitter:title","twitter:description","twitter:image"];
  for (const k of tw) {
    if (!html.includes(`name="${k}"`)) issues.push({ route: routePath, level: "warn", msg: `missing ${k}` });
  }

  const ldBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldBlocks.length === 0) {
    issues.push({ route: routePath, level: "error", msg: "no JSON-LD" });
  } else {
    let valid = 0;
    for (const b of ldBlocks) {
      try { JSON.parse(b[1]); valid++; } catch { issues.push({ route: routePath, level: "error", msg: "invalid JSON-LD" }); }
    }
    ok(routePath, `${valid} JSON-LD block(s)`);
  }

  // The crawler-visible <h1> sits inside <noscript> in the prerender shell;
  // the SPA also renders one after hydration. Check noscript shell only.
  const noscriptH1 = html.match(/<noscript>[\s\S]*?<h1>([^<]+)<\/h1>/i);
  if (!noscriptH1) {
    issues.push({ route: routePath, level: "warn", msg: "no <noscript><h1> shell" });
  } else ok(routePath, `noscript H1: "${noscriptH1[1].slice(0, 60)}"`);
}

console.log(`SEO Pre-Publish Review — ${ROUTES.length} routes\n${"=".repeat(60)}`);
for (const r of ROUTES) check(r.path);

console.log("\n" + "=".repeat(60));
const errors = issues.filter(i => i.level === "error");
const warns = issues.filter(i => i.level === "warn");
console.log(`\nResult: ${errors.length} errors, ${warns.length} warnings\n`);
for (const i of issues) console.log(`  [${i.level.toUpperCase()}] ${i.route}  ${i.msg}`);
if (errors.length) {
  console.log("\n✗ SEO review FAILED — fix errors above before deploy.");
  process.exit(1);
}
console.log("\n✓ SEO review PASSED — safe to deploy.");