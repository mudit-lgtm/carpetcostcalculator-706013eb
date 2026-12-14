// Single source of truth for trust/methodology page body copy.
// Rendered by src/pages/policy/index.tsx AND injected into the prerendered
// HTML by scripts/prerender.ts, so crawlers see the real text before JS runs.

const A = (href: string, text: string) =>
  `<a class="text-primary underline" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

export const POLICY_HTML: Record<string, string> = {
  "/about/": `
<p>Carpet Cost Calculator is a free, independent website that helps US homeowners estimate the installed cost of carpeting a room, a staircase, several rooms, a whole house or a commercial space.</p>
<h2>What this site does</h2>
<p>Each calculator takes your measurements, carpet tier and optional ZIP code and returns a cost range for carpet, padding, labor and optional extras such as old carpet removal. No signup is needed and nothing you type is stored.</p>
<h2>How estimates are calculated</h2>
<p>Area (length × width) is increased by a 10% waste allowance, then multiplied by per-square-foot rate bands for carpet, pad and labor. Labor and disposal are adjusted by a regional multiplier when you enter a ZIP code. The full formula and rate sources are on the <a class="text-primary underline" href="/how-we-calculate/">How We Calculate</a> page.</p>
<h2>Independence</h2>
<p>The site is supported by Google AdSense advertising. It is not affiliated with Lowe's, The Home Depot or any retailer or installer named on the site, and no calculator result is a paid placement.</p>
<h2>Contact</h2>
<p>Email <a class="text-primary underline" href="mailto:contact@carpetcostcalc.site">contact@carpetcostcalc.site</a> with questions or pricing corrections.</p>`,

  "/contact/": `
<p>Questions, corrections, or partnership inquiries? Email <a class="text-primary underline" href="mailto:contact@carpetcostcalc.site">contact@carpetcostcalc.site</a> and we will respond within 2 business days.</p>
<h2>Pricing correction requests</h2>
<p>If you see a price on this site that does not match a current retailer quote, please send the retailer name, ZIP code, quoted rate, and date. We check it and publish corrections within 7 days where we can confirm the error.</p>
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
<p>General questions and partnership enquiries are answered within two business days. Pricing corrections are published within seven days of confirmation. We do not sell leads, and we never pass your email to installers or retailers.</p>
<h2>What we cannot help with</h2>
<p>We are a research and calculator publisher, not an installer or retailer. We cannot book installations, issue binding quotes, handle warranty claims, or mediate disputes with Lowe's, Home Depot, Empire Today or a local contractor. For those, contact the retailer directly with your order number.</p>`,

  "/privacy/": `
<p><strong>Last updated:</strong> December 14, 2026.</p>
<p>This Privacy Policy explains how Carpet Cost Calculator (carpetcostcalc.site) handles information when you use this website.</p>
<h2>Calculator inputs</h2>
<p>All calculations run in your browser. Room sizes, carpet choices, ZIP codes and other values you enter are not sent to or stored on our servers. If you create a shareable link, your inputs are placed in that link's address so you control who sees them.</p>
<h2>Advertising and cookies</h2>
<p>This site uses Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.</p>
<p>Users may opt out of personalized advertising by visiting Google's ${A("https://adssettings.google.com/", "Ads Settings")}. You can also learn how Google uses data at ${A("https://policies.google.com/technologies/partner-sites", "How Google uses information from sites that use its services")}. To opt out of personalized advertising from other participating third-party vendors, visit ${A("https://optout.aboutads.info/", "aboutads.info")} or, in the EU, ${A("https://www.youronlinechoices.eu/", "youronlinechoices.eu")}.</p>
<h2>Consent for visitors in the EEA, UK and Switzerland</h2>
<p>For visitors from the European Economic Area, the United Kingdom and Switzerland, ad-personalization cookies stay off until you choose "Accept" in the cookie banner. If you choose "Manage preferences" and leave personalized ads off, only non-personalized ads are shown. Your choice is saved in your browser's local storage; clear site data to see the banner again.</p>
<h2>Analytics</h2>
<p>We use Google Tag Manager to load measurement tags such as Google Analytics, which uses cookies to count visits and see which pages and calculators are used. This data is aggregated and is not used to identify you. Where consent is required, analytics cookies stay off until you accept them in the cookie banner. You can also opt out with the ${A("https://tools.google.com/dlpage/gaoptout", "Google Analytics opt-out browser add-on")}. Our hosting provider also keeps standard server logs (such as IP address, browser type and pages requested) for security and reliability.</p>
<h2>Contact form and email</h2>
<p>The contact form opens your own email app; we only receive what you choose to send. We use your email address only to reply and never sell or share it.</p>
<h2>Your rights</h2>
<p>To ask about or delete information you sent us, email <a class="text-primary underline" href="mailto:contact@carpetcostcalc.site">contact@carpetcostcalc.site</a>.</p>`,

  "/terms/": `
<p><strong>Last updated:</strong> December 2026.</p>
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
  <li><strong>Sources</strong> — cost ranges come from published retailer pricing pages and U.S. Bureau of Labor Statistics wage data. The sources are linked in the <a class="text-primary underline" href="/how-we-calculate/">methodology</a>.</li>
  <li><strong>One formula</strong> — every calculator and every worked example on the site calls the same calculation, so published numbers match the tool.</li>
  <li><strong>Estimates, not quotes</strong> — we show a low-to-high range and say where our own assumptions (such as regional labor factors) are estimates.</li>
  <li><strong>Updates</strong> — prices are updated when we notice a change or when a reader reports one. There is no outside review panel; the site is run independently.</li>
</ol>
<h2>Corrections policy</h2>
<p>We publish corrections within 7 days of verifying an error and label updated facts with an inline edit note. Email <a class="text-primary underline" href="mailto:contact@carpetcostcalc.site">contact@carpetcostcalc.site</a> to flag an issue.</p>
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
<p>These bands are taken from currently published in-stock and special-order carpet pricing at ${A("https://www.lowes.com/l/floors/carpet", "Lowe's")} and ${A("https://www.homedepot.com/b/Flooring-Carpet/N-5yc1vZaq7m", "The Home Depot")}.</p>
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
<p>When you enter a 5-digit ZIP code, the calculator maps it to one of six labor regions using the USPS national ZIP-area (first-digit) grouping — a published, sourced mapping. The regional cost factors applied to that region (Northeast 1.25×, West Coast 1.20×, Mountain 1.10×, Southwest 1.05×, Southeast 1.00×, Midwest 0.90×) are <strong>our own estimates</strong>, not a published dataset. The factor is applied to the two line items that actually move with local wages — installation labor and old-carpet removal/disposal — never to carpet or padding material. With no ZIP entered, the national default range is shown.</p>
<h2>Optional line items</h2>
<ul class="list-disc pl-6">
  <li><strong>Old carpet removal &amp; haul-away:</strong> $0.25–$0.50/sq ft plus $50–$150 disposal.</li>
  <li><strong>Furniture moving:</strong> $25–$75 per room.</li>
  <li><strong>Promo presets</strong> (for example the $99 whole-home and $399 three-room pages) substitute a flat labor line in place of the per-sq-ft labor calculation, then add normal material and upgrade costs on top.</li>
</ul>
<h2>How our ranges compare with published price guides</h2>
<p>We cross-check our rate bands against pricing published by other cost guides and by Home Depot's own installation page. The table shows what each source states, as retrieved on December 4, 2026. We do not copy their figures into the calculator; this is a sanity check, and the differences are noted below.</p>
<table class="w-full text-sm border-collapse">
<thead><tr><th class="text-left p-2 border-b">Item</th><th class="text-left p-2 border-b"><a class="text-primary underline" href="https://homeguide.com/costs/carpet-installation-cost" target="_blank" rel="noopener nofollow">HomeGuide</a></th><th class="text-left p-2 border-b"><a class="text-primary underline" href="https://www.thisoldhouse.com/flooring/carpet-installation-cost" target="_blank" rel="noopener nofollow">This Old House</a> (updated 06/08/2026)</th><th class="text-left p-2 border-b"><a class="text-primary underline" href="https://www.thumbtack.com/p/carpet-installation-cost" target="_blank" rel="noopener nofollow">Thumbtack</a> (updated Jul 8, 2026)</th><th class="text-left p-2 border-b">This site</th></tr></thead>
<tbody>
<tr><td class="p-2 border-b">Installed, per sq ft</td><td class="p-2 border-b">$2-$8</td><td class="p-2 border-b">$3-$11</td><td class="p-2 border-b">$2-$13</td><td class="p-2 border-b">$3.25-$13.26 (standard $4.81-$7.72)</td></tr>
<tr><td class="p-2 border-b">Labor only, per sq ft</td><td class="p-2 border-b">$0.50-$1.50</td><td class="p-2 border-b">$0.50-$1.00</td><td class="p-2 border-b">not stated</td><td class="p-2 border-b">$0.50-$2.00</td></tr>
<tr><td class="p-2 border-b">Old carpet removal, per sq ft</td><td class="p-2 border-b">$0.25-$1.60</td><td class="p-2 border-b">$2-$3</td><td class="p-2 border-b">not stated</td><td class="p-2 border-b">about $1.50</td></tr>
<tr><td class="p-2 border-b">Stairs, per step</td><td class="p-2 border-b">$12-$45</td><td class="p-2 border-b">$11-$26 extra</td><td class="p-2 border-b">$3-$10 (up to $25 for box stairs)</td><td class="p-2 border-b">$20-$70 (see below)</td></tr>
<tr><td class="p-2 border-b">12×12 room, installed</td><td class="p-2 border-b">$250-$1,100</td><td class="p-2 border-b">$612-$2,016</td><td class="p-2 border-b">not stated</td><td class="p-2 border-b">$467-$1,909 (standard $692-$1,112)</td></tr>
</tbody></table>
<p><strong>Stairs.</strong> Published per-step prices vary widely by source and by staircase type. Dedicated stair guides state <a class="text-primary underline" href="https://angi.com/articles/cost-to-carpet-stairs.htm" target="_blank" rel="noopener nofollow">Angi</a> $14-$36 per step ($180-$470 for 13 steps), <a class="text-primary underline" href="https://homeguide.com/costs/cost-to-carpet-stairs" target="_blank" rel="noopener nofollow">HomeGuide</a> $15-$55 per step ($200-$720 for 13 steps), <a class="text-primary underline" href="https://www.fixr.com/costs/carpet-stairs" target="_blank" rel="noopener nofollow">Fixr</a> $36-$65 per step (updated January 31, 2025) and <a class="text-primary underline" href="https://latestcost.com/how-much-does-it-cost-carpet-13-stairs/" target="_blank" rel="noopener nofollow">LatestCost</a> $46-$115 per step ($600-$1,500 for 13 steps). Our $20-$70 per step ($260-$910 for 13 steps) sits inside that spread: the low end is a plain straight staircase, and the high end allows for winders, landings and spindles.</p>
<p><strong>Where we differ.</strong> Our labor high end of $2.00 per sq ft is above the $0.50-$1.50 that some guides state, and it allows for difficult jobs and high-cost regions; other guides, such as <a class="text-primary underline" href="https://angi.com/articles/cost-to-carpet-stairs.htm" target="_blank" rel="noopener nofollow">Angi</a>, quote $1-$2 per sq ft. Home Depot's installation page advertises installation starting at 69 cents per square foot, a lifetime labor warranty and basic furniture moving, and lists removal as included only with qualifying purchases; terms and promotions change, so confirm them with the retailer. If you have a real quote that falls outside our ranges, send it through the <a class="text-primary underline" href="/contact/">contact page</a> and we will review the rate band.</p>
<h2>Why we show a range, not one number</h2>
<p>Real quotes vary with sub-floor condition, room shape, seam count, stair type and local labor supply. We publish a low-to-high range so you can see where a quote sits rather than being anchored on a single figure. Treat the range as a negotiating baseline, not a binding quote.</p>
<h2>What we do not do</h2>
<p>We do not accept payment to change a rate band, we do not use affiliate-driven pricing, and we do not publish review or rating scores because we do not operate a verified review system.</p>`,
};
