// Runs before vite dev/build via npm scripts. Writes public/sitemap.xml.
import { writeFileSync, mkdirSync } from "fs";
import { resolve } from "path";
import { ROUTES, SITE_URL } from "../src/lib/routes";

// NOTE: <lastmod> intentionally omitted — the project has no per-page authoritative
// timestamp and shipping the same build-time date on every URL is a non-page-specific
// fallback that misleads crawlers. Add <lastmod> only when a real per-page change date
// is available.
const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...ROUTES.map(r => [
    `  <url>`,
    `    <loc>${SITE_URL}${r.path}</loc>`,
    `    <changefreq>${r.changefreq ?? "monthly"}</changefreq>`,
    `    <priority>${r.priority ?? "0.7"}</priority>`,
    `  </url>`,
  ].join("\n")),
  `</urlset>`,
].join("\n");

mkdirSync(resolve("public"), { recursive: true });
writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${ROUTES.length} entries)`);