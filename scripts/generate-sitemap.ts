// Runs before vite dev/build via npm scripts. Writes public/sitemap.xml.
import { writeFileSync, mkdirSync } from "fs";
import { resolve } from "path";
import { ROUTES, SITE_URL } from "../src/lib/routes";

const today = new Date().toISOString().slice(0, 10);

const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...ROUTES.map(r => [
    `  <url>`,
    `    <loc>${SITE_URL}${r.path}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    `    <changefreq>${r.changefreq ?? "monthly"}</changefreq>`,
    `    <priority>${r.priority ?? "0.7"}</priority>`,
    `  </url>`,
  ].join("\n")),
  `</urlset>`,
].join("\n");

mkdirSync(resolve("public"), { recursive: true });
writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${ROUTES.length} entries)`);