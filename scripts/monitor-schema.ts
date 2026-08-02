// Nightly structured-data monitor.
// Crawls every live route on the production domain, extracts all JSON-LD, and
// enforces the same rules as validate-build.ts — plus a diff against the
// committed known-good snapshot, so CDN/deploy-level drift is caught too.
//
//   npx tsx scripts/monitor-schema.ts            # check live site
//   npx tsx scripts/monitor-schema.ts --snapshot # rewrite snapshot from dist/
//   SOURCE=dist npx tsx scripts/monitor-schema.ts# check local build instead
//
// Set SCHEMA_ALERT_WEBHOOK (Slack/Discord/any webhook) to receive alerts.
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join, resolve } from "path";
import { ROUTES, SITE_URL } from "../src/lib/routes";

const SNAPSHOT = resolve("scripts/schema-snapshot.json");
const WRITE = process.argv.includes("--snapshot");
const FROM_DIST = WRITE || process.env.SOURCE === "dist";

type Blocks = Record<string, string>; // "@type" -> canonical JSON string

function extract(html: string): { blocks: Blocks; errors: string[] } {
  const blocks: Blocks = {};
  const errors: string[] = [];
  const found = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (!found.length) errors.push("no JSON-LD blocks");
  for (const m of found) {
    let parsed: unknown;
    try { parsed = JSON.parse(m[1]); } catch (e) { errors.push(`invalid JSON-LD: ${(e as Error).message}`); continue; }
    const items = Array.isArray(parsed) ? parsed : (parsed as any)["@graph"] ?? [parsed];
    for (const it of items as any[]) {
      if (!it || !it["@type"]) { errors.push("JSON-LD item missing @type"); continue; }
      blocks[String(it["@type"])] = JSON.stringify(it);
    }
  }
  if (/"aggregateRating"/.test(html)) errors.push("fabricated aggregateRating present");
  if (/"SearchAction"/.test(html)) errors.push("SearchAction present but site has no search");
  return { blocks, errors };
}

async function loadHtml(path: string): Promise<string> {
  if (FROM_DIST) {
    const file = path === "/" ? join("dist", "index.html") : join("dist", path.replace(/^\/|\/$/g, ""), "index.html");
    return existsSync(file) ? readFileSync(file, "utf8") : "";
  }
  const res = await fetch(`${SITE_URL}${path}`, { headers: { "Cache-Control": "no-cache" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

const MONITORED = ["FAQPage", "SoftwareApplication", "WebApplication", "BreadcrumbList", "WebSite"];

async function main() {
  const failures: string[] = [];
  const current: Record<string, Blocks> = {};
  const faqByPage = new Map<string, string>();

  for (const route of ROUTES) {
    let html = "";
    try { html = await loadHtml(route.path); }
    catch (e) { failures.push(`${route.path}: fetch failed — ${(e as Error).message}`); continue; }
    if (!html) { failures.push(`${route.path}: no HTML returned`); continue; }

    const { blocks, errors } = extract(html);
    errors.forEach(e => failures.push(`${route.path}: ${e}`));

    const monitored: Blocks = {};
    for (const t of MONITORED) if (blocks[t]) monitored[t] = blocks[t];
    current[route.path] = monitored;

    if (monitored.FAQPage) {
      for (const [other, faq] of faqByPage) {
        if (faq === monitored.FAQPage) failures.push(`${route.path}: FAQPage JSON-LD is identical to ${other} (duplicate content regression)`);
      }
      faqByPage.set(route.path, monitored.FAQPage);
    }
  }

  if (WRITE) {
    writeFileSync(SNAPSHOT, JSON.stringify(current, null, 2) + "\n");
    console.log(`[monitor] snapshot written for ${Object.keys(current).length} routes`);
    return;
  }

  if (existsSync(SNAPSHOT)) {
    const known = JSON.parse(readFileSync(SNAPSHOT, "utf8")) as Record<string, Blocks>;
    for (const [path, expected] of Object.entries(known)) {
      const got = current[path];
      if (!got) { failures.push(`${path}: missing from live site`); continue; }
      for (const type of Object.keys(expected)) {
        if (!got[type]) failures.push(`${path}: ${type} JSON-LD disappeared`);
        else if (got[type] !== expected[type]) failures.push(`${path}: ${type} JSON-LD drifted from known-good snapshot`);
      }
    }
  } else {
    console.log("[monitor] no snapshot committed yet — run with --snapshot");
  }

  const source = FROM_DIST ? "dist/" : SITE_URL;
  if (failures.length) {
    const body = `🚨 Structured-data monitor FAILED for ${source} (${failures.length} issue(s)):\n` + failures.map(f => `• ${f}`).join("\n");
    console.error(body);
    const hook = process.env.SCHEMA_ALERT_WEBHOOK;
    if (hook) {
      await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: body, content: body }) })
        .catch(e => console.error("[monitor] webhook failed:", (e as Error).message));
    }
    process.exit(1);
  }
  console.log(`✓ Structured-data monitor PASSED — ${Object.keys(current).length} routes checked on ${source}`);
}

main();
