// Post-build step: for each route in ROUTES, copy dist/index.html into the
// route's directory and inject per-page <title>, meta, canonical, OG tags,
// and JSON-LD so social-preview crawlers and search engines see unique HTML
// per URL.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve, join } from "path";
import { pathToFileURL } from "url";
import { ROUTES, SITE_URL, toolFaq, toolSummary } from "../src/lib/routes";
import { computeEstimate, SCENARIOS } from "../src/lib/carpet-calc";
import { POLICY_HTML } from "../src/lib/policy-content";

const distDir = resolve("dist");
if (!existsSync(distDir)) {
  console.log("[prerender] dist/ not found — skipping");
  process.exit(0);
}
const indexHtml = readFileSync(join(distDir, "index.html"), "utf8");

function escapeAttr(s: string) { return s.replace(/"/g, "&quot;"); }

// Static, crawlable snapshot of the calculator's initial DOM state.
// React's createRoot().render() replaces this on hydration with the identical
// live widget — this is a rendering-order fix, not a visual change.
function calculatorShell(route: typeof ROUTES[number]): string {
  // Distinct from the page H2 (which sits above) — avoids duplicate headings.
  const name = "Enter Your Room Details";
  const scenarioKey =
    route.path.includes("commercial") ? "commercial" :
    route.path.includes("hardwood") ? "compare" :
    route.path.includes("padding") ? "padding" :
    route.path.includes("lowes") ? "lowes" :
    route.path.includes("per-square-foot") ? "perSqFt" :
    route.path.includes("99-dollar") ? "promo99" :
    route.path.includes("399") ? "deal399" :
    route.path.includes("replacement") ? "replacement" :
    route.path.includes("stair") ? "stairs" :
    route.path.includes("whole-house") ? "wholeHouse" :
    route.path.includes("multi-room") ? "multiRoom" : "standard";
  const sc = SCENARIOS[scenarioKey];
  const e = computeEstimate(sc.input);
  const waste = sc.input.wastePercentage ?? 10;
  const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
  const rows: string[] = [];
  if (e.totalSqFt > 0) {
    rows.push(`<tr><td>1. Raw floor area</td><td>${e.totalSqFt.toLocaleString()} sq ft (${e.totalSqYd.toFixed(1)} sq yd)</td></tr>`);
    rows.push(`<tr><td>2. Add ${waste}% waste factor</td><td>${Math.ceil(e.adjSqFt).toLocaleString()} sq ft ordered</td></tr>`);
    rows.push(`<tr><td>3. Carpet material</td><td>${money(e.carpetLow)} – ${money(e.carpetHigh)}</td></tr>`);
    rows.push(`<tr><td>4. Padding</td><td>${money(e.paddingLow)} – ${money(e.paddingHigh)}</td></tr>`);
  }
  if (e.installLow > 0 || e.installHigh > 0)
    rows.push(`<tr><td>5. Installation labor</td><td>${e.installLow === e.installHigh ? money(e.installLow) : `${money(e.installLow)} – ${money(e.installHigh)}`}</td></tr>`);
  if (e.stairsCost > 0) rows.push(`<tr><td>6. Stairs</td><td>${money(e.stairsCost)}</td></tr>`);
  if (e.removalCost > 0) rows.push(`<tr><td>7. Old carpet removal &amp; haul-away</td><td>${money(e.removalCost)}</td></tr>`);
  return `
    <section id="calculator-static" aria-label="Carpet cost calculator" style="max-width:900px;margin:0 auto;padding:16px">
      <h2>${name}</h2>
      <p>Enter your room size below to estimate carpet, padding and professional installation cost. The worked example beneath the form is produced by the same calculation the tool runs.</p>
      <form>
        <div><label for="pr-length">Length (ft)</label>
          <input id="pr-length" name="length" type="number" value="12" placeholder="12" readonly /></div>
        <div><label for="pr-width">Width (ft)</label>
          <input id="pr-width" name="width" type="number" value="12" placeholder="12" readonly /></div>
        <div><label for="pr-quality">Carpet Quality</label>
          <select id="pr-quality" name="quality" disabled>
            <option>Budget — $2–$3/sq ft</option>
            <option selected>Standard — $3–$5/sq ft</option>
            <option>Premium — $5–$9/sq ft</option>
          </select></div>
        <div><label for="pr-install">Installation</label>
          <select id="pr-install" name="install" disabled>
            <option selected>Professional</option>
            <option>DIY</option>
          </select></div>
        <div><label for="pr-stairs">Number of Steps (optional)</label>
          <input id="pr-stairs" name="stairs" type="number" value="0" placeholder="13" readonly /></div>
        <div><label for="pr-zip">ZIP Code (optional)</label>
          <input id="pr-zip" name="zip" type="text" placeholder="e.g. 75201" readonly />
          <p>A ZIP code sets the regional labor and disposal rate. Carpeting stairs too? <a href="/stair-carpet-calculator/">Try the stair calculator</a>, or see the <a href="/">carpet replacement cost calculator</a> if you are removing old carpet. <a href="#faq">Questions about this calculator</a>.</p></div>
        <div><label for="pr-waste">Waste Factor</label>
          <input id="pr-waste" name="waste" type="number" value="${waste}" readonly /> %</div>
        <button type="button">Calculate</button>
      </form>
      <div aria-label="Worked example">
        <h3>Worked example — how this estimate is calculated</h3>
        <p><strong>Inputs:</strong> ${sc.label}. ${sc.note}</p>
        <p><strong>Total estimated cost: ${money(e.grandLow)} – ${money(e.grandHigh)}</strong> (typical mid-point ${money(e.typical)}). Labor and disposal use the ${e.regionUsed} rate; enter a ZIP code in the tool to switch regions. You can download this breakdown as a PDF from the live tool.</p>
        <table>
          <thead><tr><th>Step</th><th>Amount</th></tr></thead>
          <tbody>
            ${rows.join("\n            ")}
          </tbody>
        </table>
      </div>
    </section>`;
}

function injectMeta(html: string, route: typeof ROUTES[number], ssrHtml?: string): string {
  const url = `${SITE_URL}${route.path}`;
  const ogImage = `${SITE_URL}/carpet-icon.png`;

  // Only emit BreadcrumbList where a real multi-level visible trail exists
  // (Home → Page). The homepage has a single node, so no breadcrumb schema.
  const breadcrumb = route.path === "/" ? null : {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: route.h1 ?? route.title, item: url },
    ],
  };
  const article = null;
  const faqItems = toolFaq(route.aeo);
  const faqPage = faqItems.length ? {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqItems.map(qa => ({
      "@type": "Question", name: qa.q,
      acceptedAnswer: { "@type": "Answer", text: qa.a },
    })),
  } : null;
  const webApp = route.category === "calculator" ? {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    name: route.h1 ?? route.title, url,
    applicationCategory: "UtilitiesApplication", operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  } : null;
  const organization = {
    "@context": "https://schema.org", "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Carpet Cost Calculator", url: SITE_URL + "/",
    logo: { "@type": "ImageObject", url: ogImage },
  };
  const website = {
    "@context": "https://schema.org", "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL + "/", name: "Carpet Cost Calculator",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  const ld = [organization, website, breadcrumb, article, faqPage, webApp].filter(Boolean) as object[];

  const inject = `
    <title>${route.title}</title>
    <meta name="description" content="${escapeAttr(route.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${escapeAttr(route.title)}" />
    <meta property="og:description" content="${escapeAttr(route.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(route.title)}" />
    <meta name="twitter:description" content="${escapeAttr(route.description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    ${ld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n    ")}
  `;

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name=["']description["'][^>]*>/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>/gi, "")
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>/gi, "");

  // Strip ONLY the auto-generated CollectionPage/HowTo/FAQPage etc per-page;
  // keep WebSite/Organization/WebApplication global blocks. Easiest: strip all
  // and re-inject sitewide JSON-LD here too, so we don't double up.
  out = out.replace(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "");

  out = out.replace(/<\/head>/i, `${inject}\n  </head>`);

  const faqShell = faqItems.length
    ? `<section id="faq"><h2>Questions about this calculator</h2>${faqItems.map(qa => `<div><h3>${qa.q}</h3><p>${qa.a}</p></div>`).join("")}</section>`
    : "";
  // Supporting body copy (unique per route) so every URL — including the
  // trust/methodology pages — ships real crawlable content, not just meta.
  const summary = toolSummary(route.summary);
  const summaryShell = summary ? `<section><h2>Summary</h2><p>${summary}</p></section>` : "";
  const policyShell = POLICY_HTML[route.path] ?? "";
  const introShell = route.intro ? `<p>${route.intro}</p>` : "";
  // Real markup inside #root so crawlers see the full page in the initial HTML.
  // Preferred: the actual React route rendered on the server (header nav, full
  // article body, footer with privacy/terms/about/contact links). Fallback: the
  // lightweight static shell below, used only if server rendering is unavailable.
  const rootShell = ssrHtml ?? (`<h1>${route.h1 ?? route.title}</h1>` +
    (route.h2 ? `<h2>${route.h2}</h2>` : "") +
    introShell +
    (route.category === "policy" ? policyShell : calculatorShell(route)) +
    summaryShell + faqShell);
  out = out.replace(/<div id="root"><\/div>/, `<div id="root">${rootShell}</div>`);
  return out;
}

// Load the server bundle built by `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
let renderRoute: ((url: string) => string) | null = null;
const ssrEntry = resolve("dist-ssr/entry-server.js");
if (existsSync(ssrEntry)) {
  renderRoute = (await import(pathToFileURL(ssrEntry).href)).render;
} else {
  console.warn("[prerender] dist-ssr/entry-server.js missing — falling back to the static shell");
}

const ssr = (route: typeof ROUTES[number]): string | undefined => {
  if (!renderRoute) return undefined;
  try { return renderRoute(route.path); }
  catch (e) { console.warn(`[prerender] SSR failed for ${route.path}: ${(e as Error).message}`); return undefined; }
};

let ssrCount = 0;
for (const route of ROUTES) {
  if (route.path === "/") continue;
  const dir = join(distDir, route.path.replace(/^\/|\/$/g, ""));
  mkdirSync(dir, { recursive: true });
  const html = ssr(route);
  if (html) ssrCount++;
  writeFileSync(join(dir, "index.html"), injectMeta(indexHtml, route, html));
}
const homeHtml = ssr(ROUTES[0]);
if (homeHtml) ssrCount++;
writeFileSync(join(distDir, "index.html"), injectMeta(indexHtml, ROUTES[0], homeHtml));

console.log(`[prerender] wrote ${ROUTES.length} prerendered HTML files to dist/ (${ssrCount} with full server-rendered content)`);
