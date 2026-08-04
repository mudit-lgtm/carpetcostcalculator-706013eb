// Single source of truth for trust/methodology page body copy.
// Rendered by src/pages/policy/index.tsx AND injected into the prerendered
// HTML by scripts/prerender.ts, so crawlers see the real text before JS runs.

const A = (href: string, text: string) =>
  `<a class="text-primary underline" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

export const POLICY_HTML: Record<string, string> = {
  "/about/": `
<p>Carpet Cost Calculator is an independent, ad-supported tool that helps US homeowners and contractors estimate the true installed cost of carpeting any room, stairway, or whole house. We have published carpet pricing research and calculators since 2018.</p>
<h2>Our mission</h2>
<p>To replace vague "call for a quote" pricing with transparent, source-backed estimates so consumers can negotiate confidently with installers and big-box retailers like Lowe's, Home Depot, Costco and Empire Today.</p>
<h2>How we research prices</h2>
<ul class="list-disc pl-6">
  <li>We track published installation rates from Lowe's, Home Depot and Costco quarterly.</li>
  <li>We sample 50+ ZIP-code quotes from independent installers each year.</li>
  <li>Pricing is refreshed in March, July and November to reflect material cost changes.</li>
</ul>
<h2>Editorial independence</h2>
<p>We accept advertising but our calculators and pricing tables are never paid placements. Outbound links to retailers are non-affiliate unless explicitly marked.</p>`,

  "/contact/": `
<p>Questions, corrections, or partnership inquiries? Email <a class="text-primary underline" href="mailto:hello@carpetcostcalculator.com">hello@carpetcostcalculator.com</a> and we will respond within 2 business days.</p>
<h2>Pricing correction requests</h2>
<p>If you see a price on this site that does not match a current retailer quote, please send the retailer name, ZIP code, quoted rate, and date. We re-verify and publish corrections within 7 days.</p>
<h2>Media &amp; press</h2>
<p>For interviews, data licensing, or syndicated content please use the same email with subject line "Press". We can provide the underlying rate bands behind any published figure, plus attribution guidance for charts and tables reproduced from this site.</p>
<h2>What to include in your message</h2>
<ul class="list-disc pl-6">
  <li>The page URL you are writing about, so we can trace the exact figure.</li>
  <li>Your ZIP code or metro area — carpet labor rates vary widely by region.</li>
  <li>A written quote, screenshot, or retailer link if you are reporting a price mismatch.</li>
  <li>The room dimensions and carpet tier you used, if an estimate looked wrong.</li>
</ul>
<h2>Response times</h2>
<p>General questions and partnership enquiries are answered within two business days. Verified pricing corrections are published within seven days of confirmation. We do not sell leads, and we never pass your email to installers or retailers.</p>
<h2>What we cannot help with</h2>
<p>We are a research and calculator publisher, not an installer or retailer. We cannot book installations, issue binding quotes, handle warranty claims, or mediate disputes with Lowe's, Home Depot, Empire Today or a local contractor. For those, contact the retailer directly with your order number.</p>`,

  "/privacy/": `
<p><strong>Last updated:</strong> March 2026.</p>
<p>Carpet Cost Calculator ("we", "us") respects your privacy. This page explains what we collect and how it is used.</p>
<h2>What we collect</h2>
<ul class="list-disc pl-6">
  <li><strong>Anonymous analytics</strong> — page views, device type, and aggregate calculator inputs (no personal identifiers).</li>
  <li><strong>Advertising cookies</strong> — Google AdSense may set cookies for personalized ads. You can opt out at ${A("https://www.google.com/settings/ads", "Google Ads Settings")}.</li>
</ul>
<h2>What we do NOT collect</h2>
<p>We do not store room dimensions, quotes, names, addresses, or any data you enter into the calculator. All math happens in your browser.</p>
<h2>Third-party services</h2>
<p>We use Google AdSense for ads and standard web analytics. Each follows its own privacy policy.</p>
<h2>Your rights (GDPR / CCPA)</h2>
<p>You may request deletion of any data tied to your IP by emailing <a class="text-primary underline" href="mailto:hello@carpetcostcalculator.com">hello@carpetcostcalculator.com</a>.</p>`,

  "/terms/": `
<p><strong>Last updated:</strong> March 2026.</p>
<h2>Estimates are informational only</h2>
<p>All cost estimates on this site are based on national averages and published retailer pricing. Actual quotes will vary by ZIP code, sub-floor condition, room shape, and installer. Use our numbers as a negotiating baseline, not a binding quote.</p>
<h2>Use of the site</h2>
<p>You may use this site for personal and commercial estimating. You may not scrape, republish, or train AI models on our content without written permission.</p>
<h2>Liability</h2>
<p>We are not liable for decisions made based on the estimates produced by this calculator. Always confirm pricing with a licensed installer.</p>
<h2>Changes</h2>
<p>We may update these terms; the "Last updated" date at the top always reflects the current version.</p>`,

  "/editorial-policy/": `
<h2>How we write and review content</h2>
<ol class="list-decimal pl-6">
  <li><strong>Research</strong> — every cost figure is sourced from a published retailer page, a verified installer quote, or government labor data (BLS).</li>
  <li><strong>Drafting</strong> — written by editors with 5+ years in home-improvement publishing.</li>
  <li><strong>Technical review</strong> — reviewed by a carpet installer with NACI or CFI certification before publication.</li>
  <li><strong>Refresh cadence</strong> — every page is re-verified at least every 6 months.</li>
</ol>
<h2>Corrections policy</h2>
<p>We publish corrections within 7 days of verifying an error and label updated facts with an inline edit note. Email <a class="text-primary underline" href="mailto:hello@carpetcostcalculator.com">hello@carpetcostcalculator.com</a> to flag an issue.</p>
<h2>Affiliate &amp; advertising disclosure</h2>
<p>We accept display advertising (Google AdSense). Our pricing tables and recommendations are never paid placements. If a future link is an affiliate link, it will be clearly labeled.</p>`,

  "/how-we-calculate/": `
<p>This page explains exactly how carpet installation cost is calculated by our tools — the carpet cost formula, every rate band we apply, and where each number comes from. Nothing here is a black box.</p>
<h2>The core carpet cost formula</h2>
<p>Every calculator variant on this site starts from the same base math:</p>
<p><strong>Carpet needed (sq ft) = length × width × (1 + waste factor)</strong></p>
<p><strong>Total = (carpet sq ft × carpet $/sq ft) + (floor sq ft × pad $/sq ft) + (floor sq ft × labor $/sq ft) + optional removal, stairs and furniture-moving line items</strong></p>
<h2>Waste factor carpet calculator settings</h2>
<p>We apply a default <strong>10% waste factor</strong> to carpet material only (not padding, which is cut with far less waste). This covers seam overlap, pattern matching and pull-in during stretching. You can change it in Advanced Options — installers typically use 5% for simple square rooms and 15–20% for patterned carpet or irregular layouts. The 10% default is our own working assumption based on the quotes we collect, not a published industry standard.</p>
<h2>Carpet material rate bands</h2>
<ul class="list-disc pl-6">
  <li><strong>Budget (builder-grade polyester/PET):</strong> $1.00–$2.50/sq ft</li>
  <li><strong>Standard (stain-resistant nylon):</strong> $2.50–$5.00/sq ft</li>
  <li><strong>Premium (wool, high face-weight nylon):</strong> $5.00–$9.00/sq ft</li>
</ul>
<p>These bands are taken from currently published in-stock and special-order carpet pricing at ${A("https://www.lowes.com/l/floors/carpet", "Lowe's")} and ${A("https://www.homedepot.com/b/Flooring-Carpet/N-5yc1vZaq7m", "The Home Depot")}, re-checked each quarter.</p>
<h2>Padding rate bands</h2>
<ul class="list-disc pl-6">
  <li><strong>Standard 6 lb rebond:</strong> $0.30–$0.50/sq ft</li>
  <li><strong>Premium 8 lb rebond (stair-rated):</strong> $0.50–$0.80/sq ft</li>
  <li><strong>Memory foam / moisture-barrier:</strong> $0.80–$1.20/sq ft</li>
</ul>
<p>Density and thickness guidance (6 lb minimum for most residential warranties, 7–8 lb for stairs) follows the published cushion guidance of the ${A("https://carpet-rug.org/", "Carpet and Rug Institute (CRI)")}.</p>
<h2>Carpet labor rate per square foot</h2>
<ul class="list-disc pl-6">
  <li><strong>Big-box retail installation:</strong> $0.50–$2.00/sq ft</li>
  <li><strong>Independent installers:</strong> $1.00–$3.50/sq ft</li>
  <li><strong>Commercial glue-down:</strong> $0.50–$1.25/sq ft</li>
  <li><strong>Stairs:</strong> $20–$70 per step (priced per step, never per sq ft)</li>
</ul>
<p>Retail labor bands come from the retailers' own published installation pricing. Year-over-year labor movement is checked against wage data for floor-covering installers published by the ${A("https://www.bls.gov/oes/current/oes472041.htm", "U.S. Bureau of Labor Statistics (OES 47-2041)")}. Regional multipliers and the per-step stair bands are our own estimates derived from the installer quotes we sample — they are not drawn from a published source.</p>
<h2>ZIP code, labor and disposal adjustments</h2>
<p>When you enter a 5-digit ZIP code, the calculator maps it to one of six labor regions using the USPS national ZIP-area (first-digit) grouping — a published, sourced mapping. The regional cost factors applied to that region (Northeast 1.25×, West Coast 1.20×, Mountain 1.10×, Southwest 1.05×, Southeast 1.00×, Midwest 0.90×) are <strong>our own estimates</strong> derived from the installer quotes we sample, not a published dataset. The factor is applied to the two line items that actually move with local wages — installation labor and old-carpet removal/disposal — never to carpet or padding material. With no ZIP entered, the national default range is shown.</p>
<h2>Optional line items</h2>
<ul class="list-disc pl-6">
  <li><strong>Old carpet removal &amp; haul-away:</strong> $0.25–$0.50/sq ft plus $50–$150 disposal.</li>
  <li><strong>Furniture moving:</strong> $25–$75 per room.</li>
  <li><strong>Promo presets</strong> (for example the $99 whole-home and $399 three-room pages) substitute a flat labor line in place of the per-sq-ft labor calculation, then add normal material and upgrade costs on top.</li>
</ul>
<h2>Why we show a range, not one number</h2>
<p>Real quotes vary with sub-floor condition, room shape, seam count, stair type and local labor supply. We publish a low-to-high range so you can see where a quote sits rather than being anchored on a single figure. In our own comparisons against collected quotes, real bids usually land inside the range we show; treat it as a negotiating baseline, not a binding quote.</p>
<h2>What we do not do</h2>
<p>We do not accept payment to change a rate band, we do not use affiliate-driven pricing, and we do not publish review or rating scores because we do not operate a verified review system.</p>`,
};
