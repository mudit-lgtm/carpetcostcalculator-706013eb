// One-click SEO pre-publish review.
// Run after `npm run build`: `tsx scripts/seo-review.ts`
// Validates per-route metadata, headings, canonical, OG, Twitter, JSON-LD,
// and verifies every ROUTES entry produced a real prerendered HTML file.
import { readFileSync, existsSync } from "fs";
import { readdirSync, statSync } from "fs";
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

  const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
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

  // word count guard for tool/guide pages (skip policy + faq hub)
  const isLongFormPage = !/^\/(about|contact|privacy|terms|editorial-policy)\//.test(routePath) && routePath !== "/";
  if (isLongFormPage) {
    const componentSrc = "src/pages/seo/index.tsx";
    try {
      const src = readFileSync(componentSrc, "utf8");
      // Match content for this slug by locating its getRoute("…") block boundaries
      const slugLiteral = `getRoute("${routePath}")`;
      const idx = src.indexOf(slugLiteral);
      if (idx >= 0) {
        // crude: grab ~6000 chars of source after the route ref; strip tags; count words
        const slice = src.slice(idx, idx + 8000).replace(/<[^>]+>/g, " ").replace(/[{}\[\]()'`",;:=]/g, " ");
        const words = slice.split(/\s+/).filter(w => w.length > 2 && /[a-z]/i.test(w)).length;
        if (words < 600) {
          issues.push({ route: routePath, level: "warn", msg: `content appears thin (~${words} source-tokens)` });
        } else ok(routePath, `content rich (~${words} source-tokens)`);
      }
    } catch { /* ignore */ }
  }
}

console.log(`SEO Pre-Publish Review — ${ROUTES.length} routes\n${"=".repeat(60)}`);
for (const r of ROUTES) check(r.path);

// ── Cross-route uniqueness ─────────────────────────────────────
console.log("\n→ uniqueness checks");
const seen = <T,>(get: (r: typeof ROUTES[number]) => T | undefined, label: string) => {
  const map = new Map<T, string[]>();
  for (const r of ROUTES) {
    const v = get(r);
    if (!v) continue;
    const list = map.get(v) ?? [];
    list.push(r.path);
    map.set(v, list);
  }
  for (const [val, paths] of map) {
    if (paths.length > 1) {
      issues.push({ route: paths.join(","), level: "error", msg: `duplicate ${label}: "${String(val).slice(0, 60)}"` });
    }
  }
};
seen(r => r.title, "title");
seen(r => r.description, "description");

const faqSeen = new Map<string, string[]>();
for (const r of ROUTES) {
  for (const qa of r.aeo ?? []) {
    const list = faqSeen.get(qa.q) ?? [];
    list.push(r.path);
    faqSeen.set(qa.q, list);
  }
}
for (const [q, paths] of faqSeen) {
  if (paths.length > 1) issues.push({ route: paths.join(","), level: "warn", msg: `duplicate FAQ question across pages: "${q.slice(0, 60)}"` });
}
ok("uniqueness", "titles/descriptions/FAQ questions scanned");

// ── dist/ old-domain sweep ─────────────────────────────────────
console.log("\n→ dist/ old-domain sweep");
const OLD_HOST = "carpetcostcalculator.vercel.app";
function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) out.push(...walk(p));
    else if (/\.(html|xml|txt|json|js|css|webmanifest)$/i.test(name)) out.push(p);
  }
  return out;
}
let oldHits = 0;
for (const f of walk(dist)) {
  const content = readFileSync(f, "utf8");
  if (content.includes(OLD_HOST)) {
    issues.push({ route: f.replace(dist, ""), level: "error", msg: `old-domain reference in dist/ (${OLD_HOST})` });
    oldHits++;
  }
}
if (oldHits === 0) ok("dist", `no references to ${OLD_HOST}`);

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