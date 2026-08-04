// Single source of truth for all routes — used by SEO, sitemap, prerender, header, footer.

export const SITE_URL = "https://carpetcostcalc.site";

export interface AeoQA { q: string; a: string }
export interface RouteMeta {
  path: string;
  component: string;
  title: string;
  description: string;
  h1?: string;
  /** Complementary sub-heading — must never repeat the H1 verbatim. */
  h2?: string;
  /** First ~25 words of crawlable body copy, carrying the primary keyword. */
  intro?: string;
  keywords?: string;
  aeo?: AeoQA[];
  keyTakeaways?: string[];
  summary?: string;
  commonErrors?: { mistake: string; fix: string }[];
  geo?: { country: string; currency: string; areaServed: string[] };
  relatedSlugs?: string[];
  category?: "calculator" | "compare" | "guide" | "policy";
  faq?: { q: string; a: string }[];
  priority?: string;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
}

const US: RouteMeta["geo"] = { country: "US", currency: "USD", areaServed: ["United States"] };

// Old → new slug map. Used by vercel.json (308) and the in-app SlugRedirector
// so old indexed URLs and external backlinks never 404.
export const LEGACY_SLUG_MAP: Record<string, string> = {
  "/calculator/": "/carpet-installation-cost-calculator/",
  "/calculator": "/carpet-installation-cost-calculator/",
  "/stairs/": "/stair-carpet-calculator/",
  "/stairs": "/stair-carpet-calculator/",
  "/multi-room/": "/multi-room-carpet-calculator/",
  "/multi-room": "/multi-room-carpet-calculator/",
  "/whole-house/": "/cost-to-carpet-a-whole-house/",
  "/whole-house": "/cost-to-carpet-a-whole-house/",
  "/lowes-vs-home-depot/": "/lowes-vs-home-depot-carpet-installation/",
  "/lowes-vs-home-depot": "/lowes-vs-home-depot-carpet-installation/",
  "/lowes-carpet-installation/": "/lowes-carpet-installation-cost-calculator/",
  "/lowes-carpet-installation": "/lowes-carpet-installation-cost-calculator/",
  "/installation-cost-per-sq-ft/": "/carpet-installation-cost-per-square-foot/",
  "/installation-cost-per-sq-ft": "/carpet-installation-cost-per-square-foot/",
  "/replace-carpet-cost/": "/carpet-replacement-cost-calculator/",
  "/replace-carpet-cost": "/carpet-replacement-cost-calculator/",
  "/retailers/": "/best-carpet-retailers-compared/",
  "/retailers": "/best-carpet-retailers-compared/",
  "/cheap-carpet-installation/": "/99-dollar-carpet-installation-near-me/",
  "/cheap-carpet-installation": "/99-dollar-carpet-installation-near-me/",
  "/3-rooms-carpet-399/": "/3-rooms-of-carpet-for-399-deals/",
  "/3-rooms-carpet-399": "/3-rooms-of-carpet-for-399-deals/",
  "/10x12-room/": "/10x12-room-carpet-cost/",
  "/10x12-room": "/10x12-room-carpet-cost/",
  "/12x12-room/": "/12x12-room-carpet-cost/",
  "/12x12-room": "/12x12-room-carpet-cost/",
  "/15x15-room/": "/15x15-room-carpet-cost/",
  "/15x15-room": "/15x15-room-carpet-cost/",
  "/20x20-room/": "/20x20-room-carpet-cost/",
  "/20x20-room": "/20x20-room-carpet-cost/",
  "/faq/": "/carpet-cost-and-installation-faq/",
  "/faq": "/carpet-cost-and-installation-faq/",
  // Removed year from slug — old indexed URL still redirects
  "/carpet-installation-cost-per-square-foot-2026/": "/carpet-installation-cost-per-square-foot/",
  "/carpet-installation-cost-per-square-foot-2026": "/carpet-installation-cost-per-square-foot/",
};

export const ROUTES: RouteMeta[] = [
  { path: "/", component: "Index", category: "calculator",
    title: "Carpet Installation Cost Calculator 2026 | Free Estimator (US)",
    description: "Free carpet installation cost calculator. Get instant 2026 estimates for rooms, stairs, and whole homes. Compare Lowe's & Home Depot prices.",
    geo: US, priority: "1.0", changefreq: "weekly",
    relatedSlugs: ["/carpet-installation-cost-calculator/", "/stair-carpet-calculator/", "/multi-room-carpet-calculator/", "/lowes-vs-home-depot-carpet-installation/", "/cost-to-carpet-a-whole-house/"],
    summary: "Carpet installation in the US costs $3.50-$11.00 per square foot installed in 2026, all-in with carpet, 6-8 lb pad, and pro labor. A 12×12 bedroom runs $500-$1,300, a full 1,500 sq ft home $5,250-$13,500, and 13 stairs $260-$910. Lowe's labor averages 5-10% cheaper than Home Depot; Home Depot wins on lifetime install warranty for LifeProof carpet.",
    commonErrors: [
      { mistake: "Forgetting the 10% waste factor", fix: "Always order 10% more carpet than raw room sq ft to cover seams, pattern matches and pull-in during stretch." },
      { mistake: "Comparing carpet-only prices", fix: "Compare installed prices (carpet + pad + labor + removal). A $2/sq ft carpet quote can easily double once pad and labor are added." },
      { mistake: "Skipping padding upgrade on stairs", fix: "Stairs need 7-8 lb rebond pad. Standard 6 lb pad voids most install warranties on staircases." },
      { mistake: "Getting only one quote", fix: "Get 3 quotes — big-box (Lowe's or Home Depot) plus one local independent. Independents beat big-box by 10-20% on average." },
    ],
    keyTakeaways: [
      "Carpet installation costs $3.50-$11.00 per sq ft installed in 2026 (carpet + pad + labor).",
      "A 12×12 room costs $500-$1,300; a 1,500 sq ft home runs $5,250-$13,500 installed.",
      "Lowe's labor averages 5-10% less than Home Depot; Home Depot offers a lifetime install warranty on LifeProof.",
      "13 stairs cost $260-$910 to carpet ($20-$70 per step) — priced per step, not per sq ft.",
      "Add 10% waste to your sq ft; bundle rooms in one job to save $75-$150 in trip fees.",
    ],
    aeo: [
      { q: "How much does carpet installation cost in 2026?", a: "Carpet installation costs $3.50-$11.00 per square foot installed in 2026 across the United States, including carpet, padding, and professional labor. A 12x12 room costs about $500-$1,300 installed." },
      { q: "Is carpet cheaper at Lowe's or Home Depot?", a: "Lowe's averages $0.50-$2.00/sq ft for installation labor; Home Depot averages $0.60-$2.10/sq ft. Lowe's is generally 5-10% cheaper but Home Depot runs more $99 install promotions." },
      { q: "What is the average cost to carpet a 3 bedroom house?", a: "A typical 3-bedroom house (1,200-1,800 sq ft of carpeted area) costs $4,200-$16,200 installed in 2026, depending on carpet tier, padding, and number of stairs." },
      { q: "How long does carpet installation take?", a: "Professional installers typically install 200-300 sq ft per hour. A 12x12 room takes 1-2 hours; a 1,500 sq ft house takes 6-10 hours, often split across two days." },
      { q: "Do I need to remove furniture before carpet installation?", a: "Most retailers move standard furniture for $25-$75 per room. Beds, dressers and couches are moved; you should remove fragile items, electronics, and clear closets." },
      { q: "Is carpet still popular in 2026?", a: "Yes — carpet remains the #1 floor covering in US bedrooms and basements. New stain-resistant nylon and recycled-PET fibers have improved durability and sustainability significantly." },
    ],
  },
  { path: "/carpet-installation-cost-calculator/", component: "CalculatorPage", category: "calculator",
    title: "Carpet Installation Cost Calculator (2026) — Rooms, Stairs, Whole House",
    description: "Free 2026 carpet installation cost calculator. Enter your room size to get an instant estimate for carpet, padding, and pro labor. US pricing.",
    h1: "Carpet Installation Cost Calculator (2026)",
    geo: US, priority: "0.9", changefreq: "weekly",
    relatedSlugs: ["/stair-carpet-calculator/", "/multi-room-carpet-calculator/", "/carpet-installation-cost-per-square-foot/", "/lowes-carpet-installation-cost-calculator/", "/carpet-replacement-cost-calculator/"],
    summary: "This calculator returns an all-in 2026 US carpet installation estimate — carpet, 6-8 lb pad, professional labor and a built-in 10% waste factor. Enter length and width in feet, pick a tier (budget polyester, standard nylon, premium wool), and get a range that lands within 10-15% of a real installer quote.",
    commonErrors: [
      { mistake: "Measuring only usable floor area", fix: "Measure wall-to-wall including under toe kicks. Carpet is cut to the walls, not to the furniture footprint." },
      { mistake: "Choosing the cheapest pad", fix: "A $0.30/sq ft pad kills a $6/sq ft carpet in 3 years. Match the pad to the fiber warranty (usually 6-8 lb rebond)." },
      { mistake: "Ignoring old-carpet removal", fix: "Removal + haul-away adds $0.25-$0.50/sq ft plus $50-$150 disposal. Ask if it's included before signing." },
    ],
    keyTakeaways: [
      "Every estimate includes carpet, 6-8 lb pad, pro labor, and a 10% waste factor.",
      "Budget tier: $3.50-$5/sq ft installed. Standard nylon: $5-$7. Premium wool: $7-$9.",
      "Labor alone is $0.50-$2.00/sq ft; independents beat big-box by 10-20% on average.",
      "Old carpet removal adds $0.25-$0.50/sq ft plus $50-$150 haul-away disposal.",
      "Quotes typically land within 10-15% of the calculator's estimate.",
    ],
    aeo: [
      { q: "How accurate is this carpet cost calculator?", a: "The calculator uses 2026 US national-average pricing from Lowe's, Home Depot, and independent installers, with a 10% waste factor built in. Final quotes typically come within 10-15% of the estimate." },
      { q: "Does the estimate include padding and installation?", a: "Yes. Every estimate includes carpet material, 6-8 lb residential padding ($0.30-$0.80/sq ft), and professional installation labor ($0.50-$2.00/sq ft)." },
      { q: "How is square footage of carpet calculated?", a: "Square footage = room length × width in feet, plus 10% for waste, seams and pattern matching. A 12x12 room needs about 158 sq ft of carpet ordered." },
      { q: "What is the cheapest type of carpet to install?", a: "Builder-grade polyester carpet is the cheapest at $1.00-$2.50/sq ft material, with installed cost of $3.50-$5.00/sq ft including pad and labor." },
      { q: "How much should I tip carpet installers?", a: "Tipping is not required but appreciated. $10-$20 per installer per day is standard for good work; $40-$50 each for a difficult full-house install." },
      { q: "Can I install carpet myself to save money?", a: "DIY install saves $0.50-$2.00/sq ft in labor but requires a power stretcher, knee kicker, seaming iron and trim tools. Most DIYers save $300-$800 on a 12x12 room but risk visible seams and warranty voids." },
      { q: "Does carpet installation come with a warranty?", a: "Yes. Lowe's offers a 1-year install warranty; Home Depot offers a lifetime install warranty on most LifeProof carpet. Independent installers typically warranty 1-2 years." },
    ],
  },
  { path: "/stair-carpet-calculator/", component: "StairsPage", category: "calculator",
    title: "Stair Carpet Calculator (2026) — Cost to Carpet 13 Stairs",
    description: "Carpeting 13 stairs costs $260-$910 in 2026. Use our free stair carpet calculator for runners, full coverage, pie steps and labor estimates.",
    h1: "Stair Carpet Calculator — Cost to Carpet 13 Stairs (2026)",
    geo: US, priority: "0.9", changefreq: "weekly",
    relatedSlugs: ["/carpet-installation-cost-calculator/", "/multi-room-carpet-calculator/", "/cost-to-carpet-a-whole-house/", "/lowes-carpet-installation-cost-calculator/"],
    summary: "Stair carpet is priced per step, not per square foot. 13 standard straight stairs cost $260-$910 installed in 2026 ($20-$70 per step) including carpet, 8 lb stair-rated pad and labor. Pie or winder treads add $10-$25 per step; runners save carpet but add skill premium.",
    commonErrors: [
      { mistake: "Pricing stairs per square foot", fix: "Stairs are priced per step. A 13-stair install is $20-$70/step regardless of tread width up to 36 inches." },
      { mistake: "Using standard 6 lb pad on stairs", fix: "Use 7-8 lb stair-rated rebond pad. Standard pad compresses too fast under nosing traffic and voids most warranties." },
      { mistake: "Choosing frieze or shag for stairs", fix: "Pick low-profile loop or short cut pile (28-40 oz nylon). High-pile styles show wear paths within 12 months." },
    ],
    keyTakeaways: [
      "13 stairs cost $260-$910 to carpet installed — $20-$70 per step.",
      "Full coverage uses ~30 sq ft of carpet; a runner uses ~20 sq ft.",
      "Pie/winder treads add $10-$25 per step above straight-stair pricing.",
      "Use an 8 lb stair-rated pad — standard 6 lb pad voids most stair warranties.",
      "Best fiber: solution-dyed nylon, 28-40 oz face weight, low-profile pile.",
    ],
    aeo: [
      { q: "How much does it cost to carpet 13 stairs in the US?", a: "Carpeting 13 stairs costs $260-$910 in 2026, or $20-$70 per step including standard carpet, padding and labor. Pie or winder treads add $10-$25 per step." },
      { q: "Is a stair runner cheaper than full carpet?", a: "A stair runner uses about 30% less carpet, saving $100-$300 on a 13-step staircase, but adds $50-$150 in installation skill premium for clean edges." },
      { q: "How many square feet of carpet for 13 stairs?", a: "About 25-35 sq ft for a standard 36-inch wide 13-step staircase with full coverage; 18-22 sq ft for a runner with exposed sides." },
      { q: "What's the best carpet for stairs?", a: "Solution-dyed nylon with a low-profile loop or short cut pile (28-40 oz) is the most durable for stairs. Wool blends look premium but cost 2-3x more. Avoid frieze or shag — they show wear fast." },
      { q: "Can I use the same carpet on stairs and the landing?", a: "Yes, and most installers recommend it for visual flow. Order 10-15% extra carpet vs your room calc to account for the stair waste." },
      { q: "How long does it take to carpet stairs?", a: "A pro installer takes 2-4 hours for 13 straight stairs; 4-6 hours if there are pie/winder steps. DIY typically takes a full weekend." },
      { q: "Do carpeted stairs need a special pad?", a: "Yes — use a high-density 7-8 lb stair-rated rebond pad. Standard 6 lb pad compresses too quickly under foot traffic and voids many install warranties on stairs." },
    ],
  },
  { path: "/10x12-room-carpet-cost/", component: "Room10x12Page", category: "calculator",
    title: "Cost to Carpet a 10x12 Room (2026) — Free Estimate",
    description: "A 10x12 room (120 sq ft) costs $420-$1,080 to carpet installed in 2026. See full breakdown for budget, mid-range and premium carpet plus calculator.",
    h1: "How Much Does It Cost to Carpet a 10×12 Room? (2026)",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/12x12-room-carpet-cost/", "/15x15-room-carpet-cost/", "/20x20-room-carpet-cost/", "/carpet-installation-cost-calculator/"],
    aeo: [
      { q: "How much does it cost to carpet a 10x12 room?", a: "A 10x12 room (120 sq ft) costs $420-$1,080 to carpet installed in 2026, including padding and professional labor. Budget builds run $420-$600; premium wool runs $840-$1,080." },
      { q: "How much carpet do I need for a 10x12 room?", a: "120 sq ft + 10% waste = about 132 sq ft of carpet, or roughly 14.7 sq yards." },
      { q: "How long does it take to install carpet in a 10x12 room?", a: "A professional crew installs carpet in a 10x12 room in 1-1.5 hours including old carpet removal." },
      { q: "What is the most popular carpet for a 10x12 bedroom?", a: "Mid-grade stain-resistant nylon plush ($4-$6/sq ft installed) is the top choice for 10x12 bedrooms — soft underfoot and lasts 8-12 years." },
      { q: "Does Lowe's $99 install promo cover a 10x12 room?", a: "Yes. The Lowe's $99 whole-home install promo covers any combination of rooms when you buy 3+ qualifying STAINMASTER carpets." },
      { q: "How much padding do I need for 120 sq ft?", a: "You need 120 sq ft of pad (no waste factor) — costs $36-$96 for 6-8 lb residential rebond padding." },
    ],
  },
  { path: "/12x12-room-carpet-cost/", component: "Room12x12Page", category: "calculator",
    title: "Cost to Carpet a 12x12 Room (2026) — Calculator & Prices",
    description: "A 12x12 room (144 sq ft) costs $500-$1,300 carpeted in 2026. Get instant estimates with padding and pro installation included.",
    h1: "How Much Does It Cost to Carpet a 12×12 Room? (2026)",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/10x12-room-carpet-cost/", "/15x15-room-carpet-cost/", "/20x20-room-carpet-cost/", "/carpet-installation-cost-calculator/"],
    aeo: [
      { q: "How much does it cost to carpet a 12x12 room?", a: "A 12x12 room (144 sq ft) costs $500-$1,300 installed in 2026 with carpet, pad and labor. Mid-range nylon is typically $720-$1,000 installed." },
      { q: "How many yards of carpet for a 12x12 room?", a: "About 17.6 sq yards (144 sq ft + 10% waste = 158 sq ft ÷ 9)." },
      { q: "How long to install carpet in a 12x12 room?", a: "Professional install takes 1.5-2 hours including old carpet removal and furniture moving." },
      { q: "Is a 12x12 room considered large?", a: "12x12 (144 sq ft) is a standard US bedroom size — slightly above the average secondary bedroom (10x11) and the most common quote size for carpet retailers." },
      { q: "Should I get budget or premium carpet for a 12x12 bedroom?", a: "Standard mid-grade nylon ($720-$1,000 installed) gives the best 10-year value. Skip premium wool unless it's a master suite — the wear difference isn't visible in light-traffic bedrooms." },
      { q: "How much does Home Depot charge to carpet a 12x12 room?", a: "Home Depot charges $504-$1,274 to fully carpet a 12x12 room in 2026 ($3.50-$8.85/sq ft installed all-in)." },
    ],
  },
  { path: "/15x15-room-carpet-cost/", component: "Room15x15Page", category: "calculator",
    title: "Cost to Carpet a 15x15 Room (2026) — Free Calculator",
    description: "A 15x15 room (225 sq ft) costs $790-$2,030 installed in 2026. Calculate your exact carpet + padding + labor cost in seconds.",
    h1: "How Much Does It Cost to Carpet a 15×15 Room? (2026)",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/10x12-room-carpet-cost/", "/12x12-room-carpet-cost/", "/20x20-room-carpet-cost/", "/carpet-installation-cost-calculator/"],
    aeo: [
      { q: "How much does it cost to carpet a 15x15 room?", a: "A 15x15 room (225 sq ft) costs $790-$2,030 installed in 2026. Standard mid-range carpet with pad and labor averages $1,125-$1,575." },
      { q: "How much carpet do I need for a 15x15 room?", a: "225 sq ft + 10% waste = about 248 sq ft, or 27.5 sq yards." },
      { q: "How long does it take to install carpet in a 15x15 room?", a: "A pro crew takes 2.5-3.5 hours to install carpet in a 15x15 room including pad and old carpet removal." },
      { q: "What's a 15x15 room used for?", a: "15x15 (225 sq ft) is typical for master bedrooms, finished basement zones, and large family rooms in US homes." },
      { q: "Can Lowe's $99 install promo cover a 15x15 room?", a: "Yes, when bundled with 2 other rooms purchasing qualifying STAINMASTER carpet." },
      { q: "Should I add stairs to a 15x15 room install?", a: "If your 15x15 master is upstairs, plan $260-$910 extra for the stairs in the same install — bundling saves $50-$150 in trip fees." },
    ],
  },
  { path: "/20x20-room-carpet-cost/", component: "Room20x20Page", category: "calculator",
    title: "Cost to Carpet a 20x20 Room (2026) — Calculator & Estimate",
    description: "A 20x20 room (400 sq ft) costs $1,400-$3,600 to carpet installed in 2026. See pricing tiers and a free instant calculator.",
    h1: "How Much Does It Cost to Carpet a 20×20 Room? (2026)",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/15x15-room-carpet-cost/", "/12x12-room-carpet-cost/", "/cost-to-carpet-a-whole-house/", "/carpet-installation-cost-calculator/"],
    aeo: [
      { q: "How much does it cost to carpet a 20x20 room?", a: "A 20x20 room (400 sq ft) costs $1,400-$3,600 installed in 2026 with carpet, pad and labor. Standard mid-range is typically $2,000-$2,800." },
      { q: "How many yards of carpet for a 20x20 room?", a: "400 sq ft + 10% waste = 440 sq ft, or about 49 sq yards. Most carpet rolls are 12-15 ft wide — a 20x20 room usually needs one seam." },
      { q: "How long to install carpet in a 20x20 room?", a: "A pro crew takes 4-6 hours for a 20x20 room install including pad and seaming." },
      { q: "Is a 20x20 room considered a large room?", a: "Yes — 400 sq ft is roughly the size of a 2-car garage or a large basement family room. Most homes have at most one 20x20 carpeted room." },
      { q: "Will a 20x20 room need carpet seams?", a: "Yes. Standard 12 ft carpet rolls require one seam at the 12-15 ft mark. A skilled installer hides seams under furniture or in low-traffic zones." },
      { q: "What's the cheapest way to carpet a 20x20 room?", a: "Buy builder-grade polyester ($3.50/sq ft installed) during Lowe's $99 whole-home install promos — total ~$1,500 vs $2,800+ at standard pricing." },
    ],
  },
  { path: "/lowes-vs-home-depot-carpet-installation/", component: "LowesVsHomeDepotPage", category: "compare",
    title: "Lowe's vs Home Depot Carpet Installation Cost (2026) Compared",
    description: "Compare 2026 Lowe's vs Home Depot carpet installation costs per square foot, install fees, financing, and warranty side by side.",
    h1: "Lowe's vs Home Depot Carpet Installation — 2026 Price Comparison",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/lowes-carpet-installation-cost-calculator/", "/best-carpet-retailers-compared/", "/carpet-installation-cost-per-square-foot/", "/99-dollar-carpet-installation-near-me/"],
    keyTakeaways: [
      "Lowe's labor $0.50-$2.00/sq ft vs Home Depot $0.60-$2.10/sq ft (2026).",
      "Lowe's runs recurring $99 whole-home install promos; Home Depot runs $159 promos.",
      "Home Depot wins on warranty — lifetime install on LifeProof carpet.",
      "Home Depot ships install faster (7-14 days) vs Lowe's (10-21 days).",
      "Both offer 0% APR financing on $299+ purchases for 6-24 months.",
    ],
    aeo: [
      { q: "Is Lowe's or Home Depot cheaper for carpet installation?", a: "Lowe's labor averages $0.50-$2.00/sq ft; Home Depot averages $0.60-$2.10/sq ft in 2026. Lowe's is typically 5-10% cheaper, but Home Depot runs more $99 / $159 install promos." },
      { q: "Which has better carpet warranty?", a: "Lowe's offers 1-year install warranty; Home Depot offers a lifetime install warranty on most LifeProof and Home Decorators Collection carpet." },
      { q: "Which brands does Lowe's carry vs Home Depot?", a: "Lowe's: STAINMASTER, Shaw, Mohawk. Home Depot: LifeProof (exclusive), Home Decorators Collection, Mohawk SmartStrand. Both stock TrafficMaster basics." },
      { q: "Does Lowe's or Home Depot offer financing?", a: "Both offer 0% APR financing on $299+ purchases — Lowe's via the Lowe's Advantage Card, Home Depot via the Consumer Credit Card. Promotional periods run 6-24 months." },
      { q: "Which has faster carpet installation scheduling?", a: "Home Depot averages 7-14 days from order to install; Lowe's averages 10-21 days. Both are slower during peak Spring (April-June) and pre-holiday (October-November)." },
      { q: "Can I bring my own carpet to Lowe's or Home Depot install?", a: "No — both retailers only install carpet purchased in-store. Independent installers ($1.00-$3.50/sq ft labor) will install customer-supplied carpet." },
    ],
  },
  { path: "/lowes-carpet-installation-cost-calculator/", component: "LowesPage", category: "calculator",
    title: "Lowe's Carpet Installation Cost per Sq Ft (2026 Calculator)",
    description: "Lowe's charges $0.50-$2.00/sq ft for carpet installation in 2026. See full installed cost (carpet + pad + labor) with examples and calculator.",
    h1: "Lowe's Carpet Installation Cost Calculator (2026)",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/lowes-vs-home-depot-carpet-installation/", "/carpet-installation-cost-per-square-foot/", "/99-dollar-carpet-installation-near-me/", "/carpet-installation-cost-calculator/"],
    aeo: [
      { q: "How much does Lowe's charge to install carpet?", a: "Lowe's charges $0.50-$2.00/sq ft for installation labor in 2026, plus $0.30-$0.80/sq ft for padding. Installed cost (carpet + pad + labor) runs $3.30-$8.55/sq ft." },
      { q: "Does Lowe's offer free carpet installation?", a: "Lowe's runs $99 whole-home carpet install promotions 4-6 times a year, typically around Memorial Day, July 4th, Labor Day and Black Friday." },
      { q: "Does Lowe's price match Home Depot for carpet?", a: "Yes. Lowe's matches any local competitor's in-stock carpet price within 30 days of purchase. You must show a current ad or printed quote." },
      { q: "What's included in the Lowe's $99 install promo?", a: "Whole-home installation labor, basic tack strips, seams, and standard furniture moving. NOT included: carpet, padding, old carpet removal ($0.25-$0.50/sq ft), or stairs." },
      { q: "Does Lowe's install carpet on stairs?", a: "Yes, Lowe's charges $5-$15 extra per stair step on top of the $99 whole-home promo. A 13-step staircase adds $65-$195." },
      { q: "Can I get a free Lowe's carpet measurement?", a: "Yes — Lowe's offers free in-home professional measurement when you provide a $35-$50 refundable deposit (credited toward your purchase)." },
    ],
  },
  { path: "/carpet-installation-cost-per-square-foot/", component: "CostPerSqFtPage", category: "guide",
    title: "Carpet Installation Cost per Square Foot — US Guide",
    description: "Carpet installation costs $0.50-$2.00/sq ft for labor; $3.50-$11.00/sq ft installed with carpet and padding. See full US national breakdown.",
    h1: "Carpet Installation Cost per Square Foot",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-calculator/", "/lowes-carpet-installation-cost-calculator/", "/cost-to-carpet-a-whole-house/", "/carpet-replacement-cost-calculator/"],
    keyTakeaways: [
      "Labor only: $0.50-$2.00/sq ft (big-box) or $1.00-$3.50/sq ft (independents).",
      "All-in installed cost: $3.50-$11.00/sq ft (carpet + pad + labor + waste).",
      "Cheapest states: TX, OH, IN, GA. Priciest: CA, NY, HI ($0.80-$2.50/sq ft labor).",
      "Carpet material rose 4-6% in 2026; labor rose 3-5% per BLS data.",
      "Stairs price per step ($20-$70), not per sq ft — 3-4× more labor per sq ft.",
    ],
    aeo: [
      { q: "What is the average cost per square foot for carpet installation?", a: "Carpet installation costs $0.50-$2.00 per square foot for labor only in 2026. Fully installed (carpet + pad + labor) averages $3.50-$11.00 per square foot in the US." },
      { q: "How much is labor only for carpet install?", a: "Labor-only install is $0.50-$2.00/sq ft from big-box retailers and $1.00-$3.50/sq ft from local independent installers." },
      { q: "Why does carpet cost so much per square foot?", a: "Installed cost includes carpet ($1-$7/sq ft), pad ($0.30-$0.80), labor ($0.50-$2.00), removal ($0.25-$0.50), and 10% waste — each adds up to the $3.50-$11/sq ft installed range." },
      { q: "Which US states have the cheapest carpet installation?", a: "Texas, Ohio, Indiana, Georgia and most Southern/Midwestern states have the lowest labor at $0.45-$1.75/sq ft. California, New York and Hawaii are highest at $0.80-$2.50/sq ft." },
      { q: "Has carpet cost gone up in 2026?", a: "Yes — carpet material costs rose 4-6% in 2026 due to polypropylene and nylon yarn pricing. Labor rose 3-5% with overall flooring installer wages (per BLS data)." },
      { q: "Is per-square-foot pricing the same for stairs?", a: "No — stairs are priced per step ($20-$70 each), not per sq ft. The labor is 3-4x more complex per sq ft than flat rooms." },
    ],
  },
  { path: "/99-dollar-carpet-installation-near-me/", component: "CheapInstallPage", category: "guide",
    title: "$99 Carpet Installation Near Me & Cheap Carpet Deals (2026)",
    description: "Find $99 carpet installation deals, affordable carpet brands, and the cheapest place to buy carpet in 2026. Plus a free cost calculator.",
    h1: "$99 Carpet Installation & Cheap Carpet Deals (2026)",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/lowes-vs-home-depot-carpet-installation/", "/3-rooms-of-carpet-for-399-deals/", "/best-carpet-retailers-compared/", "/carpet-installation-cost-calculator/"],
    aeo: [
      { q: "Where can I find $99 carpet installation near me?", a: "Lowe's, Home Depot, and Empire Today run $99-$159 whole-home carpet installation promotions 4-6 times a year — Memorial Day, July 4th, Labor Day, Black Friday and Spring Pro events." },
      { q: "Is $99 carpet installation legit?", a: "Yes, but the $99 covers labor only on qualifying purchases. You still pay for the carpet, padding, and any extras like stairs or furniture moving." },
      { q: "What's the catch with $99 carpet installation?", a: "Minimum carpet purchase ($299-$699), excludes stairs, requires standard furniture, and only valid on in-stock or qualifying special-order styles. Read fine print for room-count caps." },
      { q: "When is the best time to buy carpet on sale?", a: "Memorial Day weekend, July 4th, Labor Day, Black Friday, and December clearance offer the deepest combined carpet + install discounts (20-40% off)." },
      { q: "How many rooms does $99 install cover?", a: "Lowe's $99 promo covers whole home (unlimited rooms) when buying qualifying STAINMASTER carpet. Home Depot's $159 is per-home, not per-room." },
      { q: "Can I negotiate carpet install pricing?", a: "Yes — independent installers will often beat Lowe's/Home Depot quotes by 10-20%. Bring written competitor quotes and get 3+ bids before deciding." },
    ],
  },
  { path: "/3-rooms-of-carpet-for-399-deals/", component: "ThreeRooms399Page", category: "guide",
    title: "3 Rooms of Carpet for $399 — What's Included? (2026 Guide)",
    description: "What you actually get with '3 rooms of carpet for $399' deals in 2026 — square footage limits, padding, install fees, and the real total.",
    h1: "'3 Rooms of Carpet for $399' Deals — Real Cost Explained (2026)",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/99-dollar-carpet-installation-near-me/", "/multi-room-carpet-calculator/", "/carpet-installation-cost-calculator/", "/carpet-replacement-cost-calculator/"],
    aeo: [
      { q: "Is '3 rooms of carpet for $399' a real deal?", a: "Yes — but with caveats. $399 typically covers builder-grade carpet for up to 300-360 sq ft total, basic 6 lb pad, and install. Stairs, premium pad and oversized rooms cost extra." },
      { q: "What's actually included in 3 rooms for $399?", a: "Builder-grade polyester carpet, 6 lb rebond pad, basic install in 3 rooms, and removal of old carpet from those rooms. Stairs, hallways and any room over 120 sq ft each are excluded." },
      { q: "Which retailers offer 3 rooms for $399?", a: "Empire Today, 50 Floor, and local Carpet One franchises run rotating $399-$499 3-room promos. Big-box stores (Lowe's, Home Depot) don't typically run this promo." },
      { q: "What's the real total cost of a $399 3-room deal?", a: "After typical upcharges (premium pad +$120, stairs +$300, oversized rooms +$200, hallways +$100), the real total averages $850-$1,400 installed." },
      { q: "Is the carpet quality in $399 deals any good?", a: "Builder-grade polyester (8-15 oz face weight) lasts 3-5 years in light-traffic bedrooms. Avoid for hallways, stairs, or families with pets." },
      { q: "Can I upgrade the carpet in a $399 deal?", a: "Yes — most retailers let you upgrade to mid-grade nylon for $300-$700 more total. Often a better value than the $399 base for long-term wear." },
    ],
  },
  { path: "/carpet-replacement-cost-calculator/", component: "ReplaceCarpetPage", category: "calculator",
    title: "Carpet Replacement Cost Calculator (2026) — Removal + New Carpet",
    description: "Replacing carpet costs $3.50-$11/sq ft installed in 2026 including old carpet removal & disposal. Free replacement cost calculator inside.",
    h1: "Carpet Replacement Cost Calculator (2026)",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-calculator/", "/carpet-installation-cost-per-square-foot/", "/cost-to-carpet-a-whole-house/", "/lowes-vs-home-depot-carpet-installation/"],
    aeo: [
      { q: "How much does it cost to replace carpet in the US?", a: "Replacing carpet costs $3.50-$11.00/sq ft installed in 2026, including old carpet removal ($0.25-$0.50/sq ft), disposal ($50-$150 haul-away), new pad, new carpet, and labor." },
      { q: "How often should carpet be replaced?", a: "Most residential carpet lasts 7-12 years. High-traffic areas need replacement every 5-7 years; bedrooms can last 12-15 years with regular care." },
      { q: "When should I replace carpet vs clean it?", a: "Replace if you see matting in traffic lanes, persistent odors, lifting seams, visible pad through carpet, or carpet older than 10 years. Otherwise, a $200-$400 deep clean extends life 1-2 years." },
      { q: "Does carpet removal cost extra?", a: "Yes — most retailers charge $0.25-$0.50/sq ft to remove old carpet and $50-$150 flat for disposal. A 1,500 sq ft home adds $425-$900 in removal costs." },
      { q: "Can I keep my old carpet pad?", a: "Only if it's under 5 years old, undamaged, and the same density as new carpet requires. Most pros recommend replacing pad together with carpet — it's only $0.30-$0.80/sq ft." },
      { q: "How much does it cost to replace carpet in one bedroom?", a: "Replacing carpet in a 12x12 bedroom costs $540-$1,374 in 2026 — that's the standard $500-$1,300 install plus $40-$74 in removal and disposal." },
    ],
  },
  { path: "/cost-to-carpet-a-whole-house/", component: "WholeHousePage", category: "calculator",
    title: "Cost to Carpet a Whole House — 1500, 2000 sq ft (2026)",
    description: "Carpeting a 1,500 sq ft house costs $5,250-$13,500; 2,000 sq ft costs $7,000-$18,000 installed in 2026. Whole-house calculator inside.",
    h1: "Cost to Carpet a Whole House (1,000 / 1,500 / 2,000 sq ft)",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/multi-room-carpet-calculator/", "/carpet-installation-cost-per-square-foot/", "/carpet-installation-cost-calculator/", "/carpet-replacement-cost-calculator/"],
    keyTakeaways: [
      "1,000 sq ft house: $3,500-$9,000 installed (starter homes, condos).",
      "1,500 sq ft house: $5,250-$13,500 installed (typical mid-size home).",
      "2,000 sq ft house: $7,000-$18,000 installed (larger single-family).",
      "About 50-65% of US home square footage is carpeted — mostly bedrooms and stairs.",
      "Whole-home bundles unlock $99/$159 install promos and save 10-20% vs room-by-room.",
    ],
    aeo: [
      { q: "How much does it cost to carpet a 1,500 sq ft house?", a: "Carpeting a 1,500 sq ft house costs $5,250-$13,500 installed in 2026, including carpet, padding and pro labor across all rooms." },
      { q: "How much to carpet a 2,000 sq ft house?", a: "A 2,000 sq ft house costs $7,000-$18,000 to carpet installed in 2026, depending on quality tier and number of stair steps." },
      { q: "How much to carpet a 1,000 sq ft house?", a: "$3,500-$9,000 installed in 2026 for a 1,000 sq ft house — typical for condos and small starter homes." },
      { q: "What percentage of a US home is typically carpeted?", a: "About 50-65% of US home square footage is carpeted — usually bedrooms, stairs, and basements. Kitchens, baths, entryways and most living rooms use hard flooring." },
      { q: "Can I finance whole-house carpet replacement?", a: "Yes — Lowe's and Home Depot offer 0% APR for 6-24 months on $299+ purchases. Empire Today offers in-house financing with credit approval." },
      { q: "Should I carpet the whole house at once?", a: "Yes — bundling saves 10-20% in trip fees and qualifies you for $99 whole-home install promos. Replacing room-by-room over years can cost 30-50% more total." },
    ],
  },
  { path: "/multi-room-carpet-calculator/", component: "MultiRoomPage", category: "calculator",
    title: "Multi-Room Carpet Calculator — How Much Carpet Do I Need?",
    description: "Add multiple rooms and get a single installed carpet estimate. Free multi-room carpet calculator with padding and labor included.",
    h1: "Multi-Room Carpet Calculator (2026)",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/cost-to-carpet-a-whole-house/", "/stair-carpet-calculator/", "/carpet-installation-cost-calculator/", "/3-rooms-of-carpet-for-399-deals/"],
    aeo: [
      { q: "How do I calculate carpet for multiple rooms?", a: "Add the square footage of each room (length × width), add 10% for waste and seams, then multiply by your all-in $/sq ft tier ($3.50 budget, $5.50 standard, $9.00 premium)." },
      { q: "Should I order carpet for all rooms at once?", a: "Yes — ordering all rooms in one job ensures dye-lot match across the home and saves on trip fees ($75-$150 per visit)." },
      { q: "How do I handle rooms with closets or angles?", a: "Measure the largest rectangular footprint, then add the closet/alcove dimensions separately. Round each room up to the nearest foot before adding 10% waste." },
      { q: "Can I use different carpets in different rooms?", a: "Yes — but use the same brand/line in connecting rooms to keep transitions clean. Bedrooms can use lower-grade carpet than family rooms and hallways." },
      { q: "How much carpet do I need for 4 bedrooms?", a: "4 standard 12x12 bedrooms = 576 sq ft + 10% waste = ~634 sq ft. At $5.50/sq ft installed (standard tier), that's $2,880-$3,490 total." },
      { q: "Do I need to add waste for each room separately?", a: "Yes — apply the 10% waste factor per room, not just to the total. Smaller rooms waste a higher % of carpet from a 12 ft roll." },
    ],
  },
  { path: "/best-carpet-retailers-compared/", component: "RetailersPage", category: "compare",
    title: "Best Carpet Retailers Compared — Lowe's, Home Depot, Costco (2026)",
    description: "Compare 2026 prices, install fees, financing, and warranty across Lowe's, Home Depot, Costco, Empire Today and local contractors.",
    h1: "Best Carpet Retailers in 2026 — Side-by-Side Comparison",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/lowes-vs-home-depot-carpet-installation/", "/lowes-carpet-installation-cost-calculator/", "/99-dollar-carpet-installation-near-me/"],
    aeo: [
      { q: "Who is the best carpet retailer in the US?", a: "Lowe's and Home Depot lead on price and warranty; Costco wins on member-exclusive Shaw deals; Empire Today wins on next-day install. Local independents typically beat big-box pricing 10-20%." },
      { q: "Which retailer has the best carpet warranty?", a: "Home Depot wins with a lifetime installation warranty on LifeProof carpet. Lowe's offers 1-year install warranty; most independents 1-2 years." },
      { q: "Where is the cheapest place to buy carpet?", a: "Costco (member-only Shaw exclusive pricing) and Empire Today's recurring 50%-off install promos offer the lowest installed totals on mid-grade carpet." },
      { q: "Does Costco install carpet?", a: "Yes — Costco partners with Shaw Floors. Member-only pricing, free in-home measurement, and a 30-day price-match guarantee. Install ~$0.45-$1.80/sq ft." },
      { q: "Is Empire Today worth it?", a: "Empire Today wins on speed (next-day install in most metros) and recurring 50%-off install promos. Material prices run 10-20% higher than Lowe's/Home Depot — best when you need speed." },
      { q: "Should I use a local installer instead of a big-box store?", a: "Local independents typically beat big-box pricing 10-20% and offer more carpet brand choice — but warranties are shorter and you handle dispute resolution yourself." },
    ],
  },
  { path: "/carpet-cost-and-installation-faq/", component: "FaqPage", category: "guide",
    title: "Carpet Cost FAQ — Installation, Stairs & Room Sizes (2026)",
    description: "Answers to the top carpet installation cost questions for 2026 — room sizes, stairs, Lowe's vs Home Depot, padding, removal and more.",
    h1: "Carpet Cost & Installation FAQ (2026)",
    geo: US, priority: "0.6", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-calculator/", "/carpet-installation-cost-per-square-foot/", "/lowes-vs-home-depot-carpet-installation/", "/stair-carpet-calculator/"],
    aeo: [
      { q: "How much does carpet cost installed in 2026?", a: "Carpet costs $3.50-$11.00 per square foot installed in 2026 across the US — including carpet, padding, and professional labor." },
      { q: "What's the average cost to carpet a 3-bedroom house?", a: "$4,200-$16,200 installed for 1,200-1,800 sq ft of carpeted area, depending on tier and stair count." },
      { q: "How long does carpet last?", a: "Residential carpet lasts 7-12 years; high-traffic areas 5-7 years; bedrooms up to 15 years with care." },
      { q: "Is Lowe's or Home Depot cheaper for carpet?", a: "Lowe's is typically 5-10% cheaper on labor; Home Depot wins on warranty (lifetime install on LifeProof carpet)." },
      { q: "Does carpet installation include padding?", a: "Yes — standard installed pricing includes 6-8 lb residential rebond pad ($0.30-$0.80/sq ft). Premium memory-foam pad is a $0.50-$1.20/sq ft upgrade." },
      { q: "How much does $99 carpet installation actually cost?", a: "After buying qualifying carpet ($300-$700 minimum), pad ($0.30-$0.80/sq ft), and any stair upcharges ($5-$15/step), the real total averages $1,200-$3,500 for a typical install." },
    ],
  },
  // ── Policy / trust pages (required for AdSense + E-E-A-T) ──
  // ── Newly added keyword-rich pages (no year in slug) ──
  { path: "/commercial-carpet-installation-cost/", component: "CommercialPage", category: "calculator",
    title: "Commercial Carpet Installation Cost — Office, Retail & Church",
    description: "Commercial carpet installation costs $2.50-$7.00/sq ft installed in the US — offices, retail, churches, gyms. Free calculator + tile vs broadloom pricing.",
    h1: "Commercial Carpet Installation Cost Calculator",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-calculator/", "/stair-carpet-calculator/", "/multi-room-carpet-calculator/", "/carpet-vs-hardwood-flooring-cost/", "/carpet-padding-cost-guide/"],
    summary: "Commercial carpet installation costs $2.50-$7.00 per square foot installed in the US, including glue-down or double-stick labor, contract-grade broadloom or carpet tile, and 6-8 lb commercial cushion where required. Offices average $3.50-$5.50/sq ft; retail and churches $2.50-$4.50; hospitality and corporate lobbies $5.00-$7.00.",
    keyTakeaways: [
      "Commercial carpet installed: $2.50-$7.00/sq ft (glue-down) vs $3.50-$11.00 residential.",
      "Carpet tile: $3-$6/sq ft installed; broadloom: $2.50-$5.50 installed.",
      "Office/retail glue-down labor: $0.50-$1.25/sq ft (vs $0.80-$2.00 residential stretch-in).",
      "Contract-grade nylon 26-32 oz face weight — rated for 5-10 year commercial wear.",
      "After-hours install adds 20-40% but avoids business downtime.",
    ],
    commonErrors: [
      { mistake: "Using residential carpet in an office", fix: "Spec commercial-grade solution-dyed nylon rated for 100k+ traffic cycles. Residential carpet fails in 12-24 months in office use." },
      { mistake: "Skipping moisture testing on slab", fix: "Concrete slabs need calcium-chloride or RH testing before glue-down. High moisture voids adhesive warranties." },
      { mistake: "Choosing broadloom for a modular office", fix: "Carpet tile is 20-30% cheaper to replace section-by-section as furniture layouts change." },
    ],
    aeo: [
      { q: "How much does commercial carpet installation cost?", a: "Commercial carpet installation costs $2.50-$7.00 per square foot installed in 2026. Office glue-down averages $3.50-$5.50; retail $2.50-$4.50; hospitality and corporate lobbies $5.00-$7.00." },
      { q: "Is commercial carpet cheaper than residential?", a: "Yes — commercial labor is $0.50-$1.25/sq ft (glue-down) vs $0.80-$2.00 for residential stretch-in. Contract-grade carpet material is also priced lower per sq ft than premium residential." },
      { q: "Should I use carpet tile or broadloom for my office?", a: "Carpet tile ($3-$6/sq ft installed) is easier to replace and better for open-plan offices that change layouts. Broadloom ($2.50-$5.50) gives a seamless look and lower up-front cost." },
      { q: "How long does commercial carpet last?", a: "Contract-grade nylon (26-32 oz face weight) lasts 5-10 years in offices and 3-7 years in high-traffic retail. Solution-dyed fibers extend life 20-30%." },
      { q: "Can commercial carpet be installed after hours?", a: "Yes. Most commercial installers work nights and weekends for a 20-40% premium to avoid business downtime. Adhesives typically cure in 12-24 hours before furniture reinstall." },
      { q: "Do churches, gyms and schools use commercial carpet?", a: "Yes — high-traffic assembly spaces use direct glue-down commercial carpet or carpet tile rated for 100k+ traffic cycles, typically $3-$5/sq ft installed." },
    ],
  },
  { path: "/carpet-vs-hardwood-flooring-cost/", component: "CarpetVsHardwoodPage", category: "compare",
    title: "Carpet vs Hardwood Flooring Cost — Which Is Cheaper?",
    description: "Carpet costs $3.50-$11/sq ft installed; hardwood $8-$25/sq ft installed. See lifetime cost, resale value, and where each floor wins in a US home.",
    h1: "Carpet vs Hardwood Flooring Cost Compared",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-calculator/", "/carpet-installation-cost-per-square-foot/", "/cost-to-carpet-a-whole-house/", "/carpet-replacement-cost-calculator/"],
    summary: "Carpet costs $3.50-$11.00 per square foot installed; solid hardwood costs $8-$25 per square foot installed. Carpet is 50-70% cheaper up front, but hardwood lasts 3-5× longer and adds 3-5% to home resale value.",
    keyTakeaways: [
      "Carpet installed: $3.50-$11/sq ft. Hardwood installed: $8-$25/sq ft.",
      "Carpet lifespan 7-12 years; hardwood 25-100 years (refinished 3-5×).",
      "Hardwood adds 3-5% to resale value; carpet adds 0-1%.",
      "Carpet wins on bedrooms, basements, and sound absorption.",
      "Hardwood wins on living areas, allergies, and long-term ROI.",
    ],
    aeo: [
      { q: "Is carpet or hardwood cheaper to install?", a: "Carpet is 50-70% cheaper. Carpet averages $3.50-$11/sq ft installed; hardwood averages $8-$25/sq ft installed in 2026." },
      { q: "Does hardwood add more resale value than carpet?", a: "Yes — hardwood adds 3-5% to home resale value. Carpet is neutral or adds 0-1% and buyers often plan to replace it within a year." },
      { q: "Which lasts longer, carpet or hardwood?", a: "Hardwood lasts 25-100 years with 3-5 refinishes. Carpet lasts 7-12 years before replacement." },
      { q: "Should I put carpet or hardwood in bedrooms?", a: "Carpet is warmer, quieter and cheaper for bedrooms. Hardwood is more allergy-friendly and easier to clean — both are common in US bedrooms." },
      { q: "Can I mix carpet and hardwood in the same house?", a: "Yes — the most common US layout is hardwood in living/dining/kitchen and carpet in bedrooms, stairs and basements. Use matching T-molding transitions." },
    ],
  },
  { path: "/carpet-padding-cost-guide/", component: "PaddingPage", category: "guide",
    title: "Carpet Padding Cost Guide — Density, Thickness & Price/Sq Ft",
    description: "Carpet padding costs $0.30-$1.20 per square foot in 2026. See rebond vs memory foam pricing, density (6-10 lb), and warranty requirements.",
    h1: "Carpet Padding Cost Guide",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-calculator/", "/stair-carpet-calculator/", "/carpet-installation-cost-per-square-foot/", "/carpet-replacement-cost-calculator/"],
    summary: "Carpet padding costs $0.30-$1.20 per square foot in 2026. Standard 6-8 lb rebond runs $0.30-$0.80; memory foam and moisture-barrier pads run $0.80-$1.20. Most carpet warranties require a 6 lb minimum density, and stairs need 7-8 lb.",
    keyTakeaways: [
      "Standard 6 lb rebond pad: $0.30-$0.50/sq ft.",
      "Premium 8 lb rebond (stair-rated): $0.50-$0.80/sq ft.",
      "Memory foam / moisture-barrier: $0.80-$1.20/sq ft.",
      "Most warranties require 6 lb minimum density; stairs 7-8 lb.",
      "Never reuse pad older than 5 years — voids new carpet warranty.",
    ],
    commonErrors: [
      { mistake: "Cheapest pad under premium carpet", fix: "A $0.30 pad under a $6/sq ft carpet cuts lifespan in half. Match pad density to carpet warranty spec." },
      { mistake: "Reusing old pad to save money", fix: "Pad compresses ~20% by year 5. Reusing it voids the new carpet's texture-retention warranty." },
      { mistake: "Standard pad on basement slab", fix: "Basements need a moisture-barrier pad ($0.80-$1.20/sq ft) to prevent mildew and slab wicking." },
    ],
    aeo: [
      { q: "How much does carpet padding cost per square foot?", a: "Carpet padding costs $0.30-$1.20 per square foot installed in 2026. Standard 6-8 lb rebond is $0.30-$0.80; memory foam and moisture-barrier pads are $0.80-$1.20." },
      { q: "What thickness of carpet pad is best?", a: "7/16 inch at 6-8 lb density is the sweet spot for most residential carpet. Anything thicker than 1/2 inch can flex too much and void warranties." },
      { q: "Do I need special pad for stairs?", a: "Yes — use 7-8 lb high-density rebond, 3/8 inch thick. Standard 6 lb pad compresses too fast on nosings and voids most stair warranties." },
      { q: "Is memory foam carpet pad worth it?", a: "Yes for master bedrooms, home offices, and anyone with joint pain — memory foam ($0.80-$1.20/sq ft) adds noticeable comfort but is unnecessary in low-use rooms." },
      { q: "Can I reuse my old carpet pad?", a: "Only if it's under 5 years old, undamaged, and matches your new carpet's density spec. Most installers recommend replacing pad together with carpet." },
      { q: "Does carpet padding affect the R-value?", a: "Yes — 7/16\" 8 lb rebond pad adds ~R-1.2, which reduces heat loss on ground-floor rooms and basements by 3-6%." },
    ],
  },
  { path: "/about/", component: "AboutPage", category: "policy",
    title: "About Carpet Cost Calculator — Independent US Pricing Research",
    description: "Who we are, how we research US carpet prices, and our editorial standards. Independent, ad-supported, updated 3× per year.",
    h1: "About Carpet Cost Calculator",
    geo: US, priority: "0.4", changefreq: "monthly",
  },
  { path: "/contact/", component: "ContactPage", category: "policy",
    title: "Contact Us — Carpet Cost Calculator",
    description: "Reach our editorial team for corrections, partnerships, or press inquiries about US carpet installation pricing.",
    h1: "Contact",
    geo: US, priority: "0.3", changefreq: "yearly",
  },
  { path: "/privacy/", component: "PrivacyPage", category: "policy",
    title: "Privacy Policy — Carpet Cost Calculator",
    description: "How Carpet Cost Calculator handles data, analytics, advertising cookies, and your privacy rights under GDPR and CCPA.",
    h1: "Privacy Policy",
    geo: US, priority: "0.3", changefreq: "yearly",
  },
  { path: "/terms/", component: "TermsPage", category: "policy",
    title: "Terms of Use — Carpet Cost Calculator",
    description: "Terms for using the free Carpet Cost Calculator estimates, calculators, and editorial content.",
    h1: "Terms of Use",
    geo: US, priority: "0.3", changefreq: "yearly",
  },
  { path: "/editorial-policy/", component: "EditorialPage", category: "policy",
    title: "Editorial Policy — How We Research Carpet Prices",
    description: "Our research process, expert review workflow, refresh cadence, corrections policy, and advertising disclosure.",
    h1: "Editorial Policy",
    geo: US, priority: "0.4", changefreq: "monthly",
  },
  { path: "/how-we-calculate/", component: "MethodologyPage", category: "policy",
    title: "Methodology — How We Calculate Your Carpet Estimate",
    description: "The exact formula behind our carpet cost calculator: waste factor, carpet, padding and labor rate bands, plus the named sources behind each number.",
    h1: "Methodology — How We Calculate Your Carpet Estimate",
    geo: US, priority: "0.5", changefreq: "monthly",
  },
];

// ── Per-route H1/H2/intro keyword map ─────────────────────────────────────────
// Each route owns ONE distinct primary keyword (in h1 + first ~25 words of
// intro); the h2 carries secondary keywords and never repeats the h1 verbatim.
const KEYWORDS: Record<string, { h1?: string; h2: string; intro: string }> = {
  "/": {
    h1: "Carpet Installation Cost Calculator",
    h2: "Free Instant Carpet Cost Estimate by Room Size",
    intro: "This carpet installation cost calculator gives you an instant 2026 US estimate for carpet, padding and professional labor — answering how much does carpet cost for any room size.",
  },
  "/carpet-installation-cost-calculator/": {
    h2: "Carpet Installation Cost Estimator for Bedrooms, Living Rooms & Basements",
    intro: "Use this carpet installation cost calculator by room type to price a bedroom, living room, basement or hallway with carpet, pad and pro labor included.",
  },
  "/stair-carpet-calculator/": {
    h2: "How Much to Carpet 13 Stairs — Per-Step Pricing Explained",
    intro: "This stair carpet cost calculator prices carpet, stair-rated pad and labor per step, so you can see the real cost to carpet a staircase before you get quotes.",
  },
  "/10x12-room-carpet-cost/": {
    h2: "10×12 Carpet Estimate — 120 Sq Ft With Pad and Labor",
    intro: "A 10x12 room carpet cost runs $420–$1,080 installed in 2026. Enter your exact size below to price 120 sq ft of carpet, padding and professional installation.",
  },
  "/12x12-room-carpet-cost/": {
    h2: "12×12 Carpet Estimate — 144 Sq Ft Installed Price",
    intro: "A 12x12 room carpet cost is $500–$1,300 installed in 2026, covering 144 sq ft of carpet, 6–8 lb padding and professional labor with a 10% waste factor.",
  },
  "/15x15-room-carpet-cost/": {
    h2: "15×15 Carpet Estimate — 225 Sq Ft Master Bedroom Pricing",
    intro: "A 15x15 room carpet cost is $790–$2,030 installed in 2026 for 225 sq ft of carpet, padding and labor — typical for master bedrooms and basement zones.",
  },
  "/20x20-room-carpet-cost/": {
    h2: "20×20 Carpet Estimate — 400 Sq Ft, Seams and Roll Widths",
    intro: "A 20x20 room carpet cost is $1,400–$3,600 installed in 2026 for 400 sq ft, including the seam most 12 ft carpet rolls require in a room this wide.",
  },
  "/lowes-vs-home-depot-carpet-installation/": {
    h2: "Labor Rates, Install Promos, Warranty and Scheduling Compared",
    intro: "Lowe's vs Home Depot carpet installation: Lowe's labor runs $0.50–$2.00/sq ft and Home Depot $0.60–$2.10/sq ft in 2026, with different promos and warranties.",
  },
  "/lowes-carpet-installation-cost-calculator/": {
    h2: "Lowe's Carpet Estimate — Prices With Installation and $99 Promos",
    intro: "This Lowe's carpet installation cost calculator prices Lowe's carpet with installation using published 2026 labor bands of $0.50–$2.00 per square foot.",
  },
  "/carpet-installation-cost-per-square-foot/": {
    h2: "Carpet Price per Sq Yard and per Square Meter Conversions",
    intro: "Carpet installation cost per square foot is $0.50–$2.00 for labor and $3.50–$11.00 all-in with carpet and pad across the US in 2026.",
  },
  "/99-dollar-carpet-installation-near-me/": {
    h2: "Who Runs $99 Install Promos and What the Fine Print Excludes",
    intro: "Looking for $99 carpet installation near me? Lowe's, Home Depot and Empire Today run $99–$159 whole-home install promos several times a year — here's the fine print.",
  },
  "/3-rooms-of-carpet-for-399-deals/": {
    h2: "3 Rooms of Carpet for $399 Near Me — Real Totals After Upcharges",
    intro: "\"3 rooms of carpet for $399\" deals cover builder-grade carpet, basic pad and install for roughly 300–360 sq ft. Here is what the real total looks like.",
  },
  "/carpet-replacement-cost-calculator/": {
    h2: "Carpet Removal Cost and Disposal Added to Your New Carpet Price",
    intro: "This carpet replacement cost calculator prices the full cost to replace carpet — old carpet removal, haul-away disposal, new pad, new carpet and labor.",
  },
  "/cost-to-carpet-a-whole-house/": {
    h2: "Whole-Home Carpet Pricing for 1,000, 1,500 and 2,000 Sq Ft Homes",
    intro: "The cost to carpet a whole house is $5,250–$13,500 for 1,500 sq ft and $7,000–$18,000 for 2,000 sq ft installed in 2026, including carpet, pad and labor.",
  },
  "/multi-room-carpet-calculator/": {
    h2: "How Much Carpet Do I Need for Several Rooms at Once?",
    intro: "This multi-room carpet calculator adds every room, applies a 10% waste factor per room and returns one installed total for carpet, padding and labor.",
  },
  "/best-carpet-retailers-compared/": {
    h2: "Home Depot Carpet Estimate vs Lowe's Carpet Installation Cost vs Costco",
    intro: "Best carpet retailers compared for 2026: Lowe's, Home Depot, Costco, Empire Today and local independents on price, install fees, financing and warranty.",
  },
  "/carpet-cost-and-installation-faq/": {
    h2: "Labor Cost to Install Carpet and Pad, Insurance Payouts and Metric Prices",
    intro: "This carpet cost and installation FAQ answers the most common 2026 questions on installed pricing, labor, padding, insurance replacement and metric conversions.",
  },
  "/commercial-carpet-installation-cost/": {
    h2: "Office, Retail, Church and Gym Pricing — Carpet Tile vs Broadloom",
    intro: "Commercial carpet installation cost is $2.50–$7.00 per square foot installed for offices, retail, churches and gyms, using glue-down or double-stick labor.",
  },
  "/carpet-vs-hardwood-flooring-cost/": {
    h2: "Up-Front Price, Lifespan and Resale Value Side by Side",
    intro: "Carpet vs hardwood flooring cost: carpet is $3.50–$11.00 per sq ft installed and hardwood $8–$25, but hardwood lasts three to five times longer.",
  },
  "/carpet-padding-cost-guide/": {
    h2: "Rebond vs Memory Foam Density, Thickness and Warranty Minimums",
    intro: "Carpet padding cost is $0.30–$1.20 per square foot in 2026, from 6 lb rebond up to memory-foam and moisture-barrier pads for basements and stairs.",
  },
  "/how-we-calculate/": {
    h2: "The Carpet Cost Formula, Waste Factor and Labor Rate per Square Foot",
    intro: "This page shows how carpet installation cost is calculated on this site — the exact formula, the waste factor we apply, and every rate band with its source.",
  },
  "/about/": {
    h2: "Who We Are and How We Research US Carpet Prices",
    intro: "Carpet Cost Calculator is an independent, ad-supported publisher of US carpet pricing research and free estimating tools.",
  },
  "/contact/": {
    h2: "Corrections, Partnerships and Press Enquiries",
    intro: "Reach our editorial team by email or the form below. We reply to corrections and partnership enquiries within two business days.",
  },
  "/privacy/": {
    h2: "Data We Collect, Advertising Cookies and Your Rights",
    intro: "This policy explains what data this site collects, how advertising cookies are used, and how to exercise your privacy rights.",
  },
  "/terms/": {
    h2: "Estimate Disclaimers and Acceptable Use",
    intro: "These terms cover how our estimates may be used, what they are not, and the limits of our liability.",
  },
  "/editorial-policy/": {
    h2: "Research, Review, Refresh Cadence and Corrections",
    intro: "Our editorial process covers how figures are researched, who reviews them, how often pages are refreshed, and how corrections are published.",
  },
};

for (const r of ROUTES) {
  const k = KEYWORDS[r.path];
  if (!k) continue;
  if (k.h1 && !r.h1) r.h1 = k.h1;
  r.h2 = k.h2;
  r.intro = k.intro;
}

export const getRoute = (path: string) => ROUTES.find(r => r.path === path)!;

// ── Tool-first content helpers ────────────────────────────────────
// This site is a calculator, not a blog. These two helpers trim route metadata
// down to what supports using/trusting the tool, and are used by every render
// path (React components AND the prerenderer) so page HTML and JSON-LD match.

/** Questions that are general carpet knowledge rather than tool usage. */
const GENERIC_FAQ = [
  /how long/i, /still popular/i, /should i tip/i, /\btip\b/i,
  /used for\?/i, /considered large/i, /best (carpet|fiber|type)/i,
  /most popular/i, /furniture/i, /warranty/i, /myself/i, /\bdiy\b/i,
  /trend/i, /clean/i, /last\b/i, /lifespan/i,
];

/** Keeps only FAQs about using the calculator or trusting its output. */
export function toolFaq(items?: AeoQA[]): AeoQA[] {
  if (!items?.length) return [];
  const kept = items.filter(i => !GENERIC_FAQ.some(rx => rx.test(i.q)));
  return (kept.length >= 3 ? kept : items).slice(0, 5);
}

/** Shrinks a route summary to 1-2 sentences framing what the tool estimates. */
export function toolSummary(text?: string): string | undefined {
  if (!text) return undefined;
  const parts = text.match(/[^.!?]+[.!?]+/g);
  if (!parts) return text;
  return parts.slice(0, 2).join(" ").trim();
}
