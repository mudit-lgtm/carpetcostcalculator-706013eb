// Post-build step: for each route in ROUTES, copy dist/index.html into the
// route's directory and inject per-page <title>, meta, canonical, OG tags,
// and JSON-LD so social-preview crawlers and search engines see unique HTML
// per URL.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve, join } from "path";
import { ROUTES, SITE_URL } from "../src/lib/routes";

const distDir = resolve("dist");
if (!existsSync(distDir)) {
  console.log("[prerender] dist/ not found — skipping");
  process.exit(0);
}
const indexHtml = readFileSync(join(distDir, "index.html"), "utf8");

function escapeAttr(s: string) { return s.replace(/"/g, "&quot;"); }

function injectMeta(html: string, route: typeof ROUTES[number]): string {
  const url = `${SITE_URL}${route.path}`;
  const ogImage = `${SITE_URL}/carpet-icon.png`;

  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: route.path === "/"
      ? [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" }]
      : [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name: route.h1 ?? route.title, item: url },
        ],
  };
  const article = route.path === "/" ? null : {
    "@context": "https://schema.org", "@type": "Article",
    headline: route.h1 ?? route.title, description: route.description,
    datePublished: "2026-01-01", dateModified: new Date().toISOString().slice(0, 10),
    author: { "@type": "Organization", name: "Carpet Cost Calculator" },
    publisher: { "@type": "Organization", name: "Carpet Cost Calculator", logo: { "@type": "ImageObject", url: ogImage } },
    mainEntityOfPage: url,
  };
  const ld = [breadcrumb, article].filter(Boolean) as object[];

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

  const bodyShell = `<noscript><h1>${route.h1 ?? route.title}</h1><p>${route.description}</p></noscript>`;
  out = out.replace(/<div id="root"><\/div>/, `<div id="root"></div>\n    ${bodyShell}`);
  return out;
}

for (const route of ROUTES) {
  if (route.path === "/") continue;
  const dir = join(distDir, route.path.replace(/^\/|\/$/g, ""));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), injectMeta(indexHtml, route));
}
writeFileSync(join(distDir, "index.html"), injectMeta(indexHtml, ROUTES[0]));

console.log(`[prerender] wrote ${ROUTES.length} prerendered HTML files to dist/`);