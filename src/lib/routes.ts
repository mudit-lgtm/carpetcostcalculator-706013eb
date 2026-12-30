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
  "/calculator/": "/",
  "/calculator": "/",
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
  "/replace-carpet-cost/": "/carpet-replacement-cost/",
  "/replace-carpet-cost": "/carpet-replacement-cost/",
  "/retailers/": "/best-carpet-retailers-compared/",
  "/retailers": "/best-carpet-retailers-compared/",
  "/cheap-carpet-installation/": "/99-dollar-carpet-installation-near-me/",
  "/cheap-carpet-installation": "/99-dollar-carpet-installation-near-me/",
  "/3-rooms-carpet-399/": "/best-carpet-retailers-compared/",
  "/3-rooms-carpet-399": "/best-carpet-retailers-compared/",
  "/10x12-room/": "/carpet-cost-by-room-size/",
  "/10x12-room": "/carpet-cost-by-room-size/",
  "/10x12-room-carpet-cost/": "/carpet-cost-by-room-size/",
  "/10x12-room-carpet-cost": "/carpet-cost-by-room-size/",
  "/12x12-room/": "/carpet-cost-by-room-size/",
  "/12x12-room": "/carpet-cost-by-room-size/",
  "/12x12-room-carpet-cost/": "/carpet-cost-by-room-size/",
  "/12x12-room-carpet-cost": "/carpet-cost-by-room-size/",
  "/15x15-room/": "/carpet-cost-by-room-size/",
  "/15x15-room": "/carpet-cost-by-room-size/",
  "/15x15-room-carpet-cost/": "/carpet-cost-by-room-size/",
  "/15x15-room-carpet-cost": "/carpet-cost-by-room-size/",
  "/20x20-room/": "/carpet-cost-by-room-size/",
  "/20x20-room": "/carpet-cost-by-room-size/",
  "/20x20-room-carpet-cost/": "/carpet-cost-by-room-size/",
  "/20x20-room-carpet-cost": "/carpet-cost-by-room-size/",
  "/faq/": "/carpet-cost-and-installation-faq/",
  "/faq": "/carpet-cost-and-installation-faq/",
  // Removed year from slug — old indexed URL still redirects
  "/carpet-installation-cost-per-square-foot-2026/": "/carpet-installation-cost-per-square-foot/",
  "/carpet-installation-cost-per-square-foot-2026": "/carpet-installation-cost-per-square-foot/",
  "/carpet-installation-cost-calculator/": "/",
  "/carpet-installation-cost-calculator": "/",
  "/carpet-replacement-cost-calculator/": "/carpet-replacement-cost/",
  "/carpet-replacement-cost-calculator": "/carpet-replacement-cost/",
  "/3-rooms-of-carpet-for-399-deals/": "/best-carpet-retailers-compared/",
  "/3-rooms-of-carpet-for-399-deals": "/best-carpet-retailers-compared/",
};

export const ROUTES: RouteMeta[] = [
  { path: "/", component: "Index", category: "calculator",
    title: "Carpet Installation Cost Calculator — Free Carpet Cost Estimator",
    description: "Free carpet installation cost calculator. Get instant 2026 estimates for rooms, stairs, and whole homes. Compare Lowe's & Home Depot prices.",
    geo: US, priority: "1.0", changefreq: "weekly",
    relatedSlugs: ["/stair-carpet-calculator/", "/multi-room-carpet-calculator/", "/lowes-vs-home-depot-carpet-installation/", "/cost-to-carpet-a-whole-house/"],
    summary: "Carpet installation in the US costs $3.25-$13.26 per square foot installed in 2026, all-in with carpet, 6-8 lb pad, and pro labor. A 12×12 bedroom runs $692-$1,112 with standard carpet ($467-$1,909 across all tiers), a full 1,500 sq ft home $7,211-$11,583 (standard), and 13 stairs $260-$910. In our calculator Lowe's comes out about 5% cheaper than Home Depot; Home Depot advertises a lifetime labor warranty.",
    commonErrors: [
      { mistake: "Forgetting the 10% waste factor", fix: "Always order 10% more carpet than raw room sq ft to cover seams, pattern matches and pull-in during stretch." },
      { mistake: "Comparing carpet-only prices", fix: "Compare installed prices (carpet + pad + labor + removal). A $2/sq ft carpet quote can easily double once pad and labor are added." },
      { mistake: "Skipping padding upgrade on stairs", fix: "Stairs need 7-8 lb rebond pad. Standard 6 lb pad voids most install warranties on staircases." },
      { mistake: "Getting only one quote", fix: "Get 3 quotes — big-box (Lowe's or Home Depot) plus one local independent. Independents beat big-box by 10-20% on average." },
    ],
    keyTakeaways: [
      "Carpet installation costs $3.25-$13.26 per sq ft installed in 2026 (carpet + pad + labor).",
      "A 12×12 room costs $692-$1,112; a 1,500 sq ft home runs $7,211-$11,583 installed (standard carpet).",
      "Lowe's labor averages 5-10% less than Home Depot; Home Depot offers a lifetime install warranty on LifeProof.",
      "13 stairs cost $260-$910 to carpet ($20-$70 per step) — priced per step, not per sq ft.",
      "Add 10% waste to your sq ft; bundle rooms in one job to save $75-$150 in trip fees.",
    ],
    aeo: [
      { q: "How much is carpet per square foot installed?", a: "New carpet costs about $3.25-$13.26 per sq ft installed (carpet, pad and labor). Budget carpet runs $3.25-$4.81, standard $4.81-$7.72 and premium $7.72-$13.26 per sq ft. Enter your room size above for an exact carpet cost estimate." },
      { q: "How much is carpet for a typical room?", a: "Carpet and installation cost for a 12x12 room is about $692-$1,112 with standard carpet. Use the carpet cost calculator above with your own length, width and ZIP code to get a carpet quote range for your home." },
      { q: "How much does carpet installation cost in 2026?", a: "Carpet installation costs $3.25-$13.26 per square foot installed in 2026 across the United States, including carpet, padding, and professional labor. A 12x12 room costs about $692-$1,112 installed with standard carpet." },
      { q: "Is carpet cheaper at Lowe's or Home Depot?", a: "Lowe's averages $0.50-$2.00/sq ft for installation labor; Home Depot averages $0.60-$2.10/sq ft. In our calculator Lowe's comes out about 5% cheaper; both stores run install promotions that change through the year." },
      { q: "What is the average cost to carpet a 3 bedroom house?", a: "A typical 3-bedroom house (1,200-1,800 sq ft of carpeted area) costs $5,768-$13,900 installed in 2026 with standard carpet ($3,894-$23,859 across all tiers), depending on carpet tier, padding, and number of stairs." },
      { q: "How long does carpet installation take?", a: "Professional installers typically install 200-300 sq ft per hour. A 12x12 room takes 1-2 hours; a 1,500 sq ft house takes 6-10 hours, often split across two days." },
      { q: "Do I need to remove furniture before carpet installation?", a: "Most retailers move standard furniture for $25-$75 per room. Beds, dressers and couches are moved; you should remove fragile items, electronics, and clear closets." },
      { q: "Is carpet still popular in 2026?", a: "Yes — carpet remains the #1 floor covering in US bedrooms and basements. New stain-resistant nylon and recycled-PET fibers have improved durability and sustainability significantly." },
    ],
  },
  { path: "/stair-carpet-calculator/", component: "StairsPage", category: "calculator",
    title: "Stair Carpet Calculator (2026) — Cost to Carpet 13 Stairs",
    description: "Carpeting 13 stairs costs $260-$910 in 2026. Use our free stair carpet calculator for runners, full coverage, pie steps and labor estimates.",
    h1: "Stair Carpet Calculator — Cost to Carpet 13 Stairs (2026)",
    geo: US, priority: "0.9", changefreq: "weekly",
    relatedSlugs: ["/multi-room-carpet-calculator/", "/cost-to-carpet-a-whole-house/", "/carpet-replacement-cost/", "/carpet-installation-cost-per-square-foot/"],
    summary: "Stair carpet is priced per step, not per square foot. 13 standard straight stairs cost $260-$910 installed in 2026 ($20-$70 per step) including carpet, 8 lb stair-rated pad and labor. Pie or winder treads add $10-$25 per step; runners save carpet but add skill premium.",
    commonErrors: [
      { mistake: "Pricing stairs per square foot", fix: "Stairs are priced per step. A 13-stair install is $20-$70/step regardless of tread width up to 36 inches." },
      { mistake: "Using standard 6 lb pad on stairs", fix: "Use 7-8 lb stair-rated rebond pad. Standard pad compresses too fast under nosing traffic and voids most warranties." },
      { mistake: "Choosing frieze or shag for stairs", fix: "Pick low-profile loop or short cut pile (28-40 oz nylon). High-pile styles show wear paths within 12 months." },
    ],
    keyTakeaways: [
      "13 stairs cost $260-$910 to carpet installed — $20-$70 per step.",
      "Full coverage uses about 62 sq ft of carpet (order about 68 sq ft); a runner needs about 44 sq ft.",
      "Pie/winder treads add $10-$25 per step above straight-stair pricing.",
      "Use an 8 lb stair-rated pad — standard 6 lb pad voids most stair warranties.",
      "Best fiber: solution-dyed nylon, 28-40 oz face weight, low-profile pile.",
    ],
    aeo: [
      { q: "How much does it cost to carpet 13 stairs in the US?", a: "Carpeting 13 stairs costs $260-$910 in 2026, or $20-$70 per step including standard carpet, padding and labor. Pie or winder treads add $10-$25 per step." },
      { q: "What is the cost to carpet stairs?", a: "The cost to carpet stairs is $20-$70 per step installed, so a standard 13-step staircase costs $260-$910. Use the stair carpet calculator above with your step count, riser height and tread depth for an exact figure." },
      { q: "How much is a stair carpet runner or full stair carpet?", a: "A full stair carpet for 13 steps costs $260-$910 installed. A stair runner uses about 30% less carpet but adds $50-$150 for edge binding and installation." },
      { q: "Is a stair runner cheaper than full carpet?", a: "A stair runner uses about 30% less carpet, saving $100-$300 on a 13-step staircase, but adds $50-$150 in installation skill premium for clean edges." },
      { q: "How many square feet of carpet for 13 stairs?", a: "About 62 sq ft for a standard 36-inch wide 13-step staircase with full coverage, so order about 68 sq ft with 10% waste. A runner covering 65% of the width needs about 44 sq ft." },
      { q: "What's the best carpet for stairs?", a: "Solution-dyed nylon with a low-profile loop or short cut pile (28-40 oz) is the most durable for stairs. Wool blends look premium but cost 2-3x more. Avoid frieze or shag — they show wear fast." },
      { q: "Can I use the same carpet on stairs and the landing?", a: "Yes, and most installers recommend it for visual flow. Order 10-15% extra carpet vs your room calc to account for the stair waste." },
      { q: "How long does it take to carpet stairs?", a: "A pro installer takes 2-4 hours for 13 straight stairs; 4-6 hours if there are pie/winder steps. DIY typically takes a full weekend." },
      { q: "Do carpeted stairs need a special pad?", a: "Yes — use a high-density 7-8 lb stair-rated rebond pad. Standard 6 lb pad compresses too quickly under foot traffic and voids many install warranties on stairs." },
    ],
  },
  { path: "/carpet-cost-by-room-size/", component: "RoomSizePage", category: "calculator",
    title: "Carpet Cost by Room Size (2026): 10x12, 12x12, 15x15, 20x20",
    description: "Carpet cost by room size in 2026: a 10x12 room runs $577-$927 with standard carpet, a 12x12 $692-$1,112, a 20x20 $1,923-$3,089. Size table + calculator.",
    h1: "Carpet Cost by Room Size (2026) — 8×10 to 20×20 Rooms",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-per-square-foot/", "/carpet-replacement-cost/", "/multi-room-carpet-calculator/", "/cost-to-carpet-a-whole-house/", "/carpet-padding-cost-guide/"],
    aeo: [
      { q: "How much does it cost to carpet a 10x12 room?", a: "A 10x12 room (120 sq ft) costs about $577-$927 installed with standard nylon, including pad and professional labor at Midwest rates. Budget carpet runs $389-$577 and premium $927-$1,591." },
      { q: "How much does it cost to carpet a 12x12 room?", a: "A 12x12 room (144 sq ft) costs about $692-$1,112 installed with standard nylon, or $467-$1,909 across budget to premium carpet." },
      { q: "How much does it cost to carpet a 15x15 room?", a: "A 15x15 room (225 sq ft) costs about $1,082-$1,737 installed with standard nylon. It is wider than a 12 ft roll, so plan for one seam." },
      { q: "How much does it cost to carpet a 20x20 room?", a: "A 20x20 room (400 sq ft) costs about $1,923-$3,089 installed with standard nylon, or $1,298-$5,302 across all tiers, and needs a seam on a standard 12 ft roll." },
      { q: "How much carpet do I need for a 10x12 room?", a: "120 sq ft plus about 10% for waste is roughly 132 sq ft, or 14.7 square yards. Laid on a 12 ft roll, the room can often be cut from a single 10 ft length." },
      { q: "Will a 15x15 or 20x20 room need a carpet seam?", a: "Yes on a standard 12 ft roll: any room wider than 12 ft in both directions needs a second piece. Some styles come on 15 ft rolls, which can remove the seam in a 15x15 room." },
      { q: "How long does it take to install carpet by room size?", a: "A two-person crew typically needs 1-2 hours for rooms under 200 sq ft, 2-3 hours for 200-300 sq ft and 4-6 hours above 300 sq ft, including pad and old carpet removal." },
      { q: "Does room size change the cost per square foot?", a: "Yes. Small rooms usually cost more per square foot because minimum charges and trip fees are spread over fewer square feet, while very large rooms add seam labor." },
    ],
  },
  { path: "/carpet-replacement-cost/", component: "ReplacementPage", category: "calculator",
    title: "Carpet Replacement Cost (2026): Removal, Disposal & New Carpet",
    description: "What it costs to replace old carpet: new carpet, pad and labor plus removal and haul-away, with a size table generated by our calculator and a repair-or-replace checklist.",
    h1: "Carpet Replacement Cost: Removing Old Carpet and Installing New (2026)",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/carpet-cost-by-room-size/", "/carpet-installation-cost-per-square-foot/", "/carpet-padding-cost-guide/", "/stair-carpet-calculator/", "/cost-to-carpet-a-whole-house/"],
    aeo: [
      { q: "How much does it cost to replace carpet in a 12x12 room?", a: "With standard carpet, a 12x12 room (144 sq ft) costs about $692-$1,112 installed. Adding old-carpet removal and furniture moving brings the total to about $1,006-$1,426 in our calculator." },
      { q: "How much does carpet removal cost?", a: "Our calculator prices removal and haul-away at about $1.50 per square foot of carpet area, adjusted for region. For a 12x12 room that is roughly $214 at Midwest rates." },
      { q: "Does carpet replacement cost more than new installation?", a: "Yes, by the cost of removal and disposal, plus any furniture moving and subfloor repair. In our calculator removal adds roughly 20-30% to a standard-tier room." },
      { q: "Can I remove the old carpet myself to save money?", a: "Often yes. Cutting the old carpet into strips, rolling it up and pulling the pad is physical but straightforward, and it removes the removal line item. Staples and tack strips must be cleared before the new installation." },
      { q: "Should I replace the pad when I replace carpet?", a: "Usually yes. Old pad compresses and holds odors and moisture, and new carpet over worn pad wears faster. Pad is a small share of the total, so reusing it rarely saves much." },
      { q: "How do I know whether to repair or replace carpet?", a: "Patch or re-stretch for isolated burns, small stains or rippling. Replace when wear is widespread, odors persist after cleaning, there is moisture damage or the backing is breaking down." },
      { q: "Is DIY carpet replacement cheaper?", a: "Our calculator shows labor removed from the estimate when you switch to DIY. Stretching and seaming need specialist tools, so many people remove the old carpet themselves and hire a pro for installation." },
      { q: "What extra costs come with replacing carpet?", a: "Common extras are furniture moving, subfloor repair or leveling, new tack strip and transitions, and stairs priced per step. Ask for each as a separate line on a written quote." }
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
      "Lowe's labor warranty is 1 year; Home Depot advertises a lifetime labor warranty (Dec 2026).",
      "Home Depot wins on warranty — lifetime install on LifeProof carpet.",
      "Home Depot ships install faster (7-14 days) vs Lowe's (10-21 days).",
      "Both offer 0% APR financing on $299+ purchases for 6-24 months.",
    ],
    aeo: [
      { q: "Is Lowe's or Home Depot cheaper for carpet installation?", a: "Lowe's labor averages $0.50-$2.00/sq ft; Home Depot averages $0.60-$2.10/sq ft in 2026. In our calculator Lowe's comes out about 5% cheaper; compare written quotes because install offers change often." },
      { q: "Which has better carpet warranty?", a: "Lowe's offers 1-year install warranty; Home Depot offers a lifetime install warranty on most LifeProof and Home Decorators Collection carpet." },
      { q: "Which brands does Lowe's carry vs Home Depot?", a: "Lowe's: STAINMASTER, Shaw, Mohawk. Home Depot: LifeProof (exclusive), Home Decorators Collection, Mohawk SmartStrand. Both stock TrafficMaster basics." },
      { q: "Does Lowe's or Home Depot offer financing?", a: "Both offer 0% APR financing on $299+ purchases — Lowe's via the Lowe's Advantage Card, Home Depot via the Consumer Credit Card. Promotional periods run 6-24 months." },
      { q: "Which has faster carpet installation scheduling?", a: "Home Depot averages 7-14 days from order to install; Lowe's averages 10-21 days. Both are slower during peak Spring (April-June) and pre-holiday (October-November)." },
      { q: "Can I bring my own carpet to Lowe's or Home Depot install?", a: "No — both retailers only install carpet purchased in-store. Independent installers ($1.00-$3.50/sq ft labor) will install customer-supplied carpet." },
    ],
  },
  { path: "/lowes-carpet-installation-cost-calculator/", component: "LowesPage", category: "compare",
    title: "How Much Does Lowe's Charge to Install Carpet? Cost Calculator",
    description: "Lowe's carpet installation cost in 2026: $0.50-$2.00/sq ft labor. Lowe's vs Home Depot carpet cost, promo cycles, price match and stair add-ons compared.",
    h1: "Lowe's Carpet Installation Cost Calculator",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/lowes-vs-home-depot-carpet-installation/", "/best-carpet-retailers-compared/", "/carpet-installation-cost-per-square-foot/", "/99-dollar-carpet-installation-near-me/"],
    aeo: [
      { q: "How much does Lowe's charge to install carpet?", a: "Lowe's charges $0.50-$2.00/sq ft for installation labor in 2026, plus $0.30-$0.80/sq ft for padding. In our calculator, installed cost (carpet + pad + labor) with standard carpet runs $4.57-$7.34/sq ft." },
      { q: "How much does Lowe's charge for carpet installation per square foot?", a: "Lowe's carpet installation labor is about $0.50-$2.00 per sq ft. With carpet and pad included, Lowe's installed pricing in our calculator is $4.57-$7.34 per sq ft for standard carpet." },
      { q: "What does Lowe's carpet installation include?", a: "Lowe's says installation includes pad when needed and surface prep up to a 1/4-inch adjustment, backed by a 1-year limited labor warranty. Furniture moving costs extra, dump fees may apply, and mileage fees apply beyond 20 miles from the store (Lowe's carpet installation page, Dec 2026)." },
      { q: "Does Lowe's offer free carpet installation?", a: "Sometimes. A Lowe's flooring page advertised free carpet installation with a $499 minimum purchase on carpet priced at 99 cents per sq ft or more. Offers change, so check the current terms in store." },
      { q: "Does Lowe's price match Home Depot for carpet?", a: "Lowe's publishes a price-match policy and an install-project price guarantee, each with conditions and exclusions. Read the current policy on Lowe's site before relying on it." },
      { q: "What does a Lowe's install offer leave out?", a: "Install offers cover labor only. Carpet, pad, old carpet removal, furniture moving and stairs are typically extra, so ask for each as a separate line on the written quote." },
      { q: "Does Lowe's install carpet on stairs?", a: "Yes. Stairs are priced separately from room installation; Lowe's gives the exact price in the quote after measurement. Our calculator uses $20-$70 per step, or $260-$910 for 13 steps." },
      { q: "Can I get a free Lowe's carpet measurement?", a: "Yes — Lowe's offers free in-home professional measurement when you provide a $35-$50 refundable deposit (credited toward your purchase)." },
    ],
  },
  { path: "/carpet-installation-cost-per-square-foot/", component: "CostPerSqFtPage", category: "guide",
    title: "Carpet Installation Cost per Square Foot (Budget to Premium)",
    description: "Carpet installation costs $0.50-$2.00/sq ft for labor; $3.25-$13.26/sq ft installed with carpet and padding. See full US national breakdown.",
    h1: "Carpet Installation Cost per Square Foot — Price by Carpet Tier",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/carpet-cost-by-room-size/", "/cost-to-carpet-a-whole-house/", "/carpet-padding-cost-guide/", "/carpet-vs-hardwood-flooring-cost/", "/commercial-carpet-installation-cost/", "/carpet-cost-and-installation-faq/"],
    keyTakeaways: [
      "Labor only: $0.50-$2.00/sq ft (big-box) or $1.00-$3.50/sq ft (independents).",
      "All-in installed cost: $3.25-$13.26/sq ft (carpet + pad + labor + waste).",
      "Cheapest states: TX, OH, IN, GA. Priciest: CA, NY, HI ($0.80-$2.50/sq ft labor).",
      "Prices shift with material costs, wages and region, so confirm with a local written quote.",
      "Stairs price per step ($20-$70), not per sq ft — 3-4× more labor per sq ft.",
    ],
    aeo: [
      { q: "What is the average cost per square foot for carpet installation?", a: "Carpet installation costs $0.50-$2.00 per square foot for labor only in 2026. Fully installed (carpet + pad + labor) averages $3.25-$13.26 per square foot in the US." },
      { q: "How much is labor only for carpet install?", a: "Labor-only install is $0.50-$2.00/sq ft from big-box retailers and $1.00-$3.50/sq ft from local independent installers." },
      { q: "Why does carpet cost so much per square foot?", a: "Installed cost includes carpet ($1-$7/sq ft), pad ($0.30-$0.80), labor ($0.50-$2.00), removal ($0.25-$0.50), and 10% waste — each adds up to the $3.25-$13.26/sq ft installed range." },
      { q: "Which US states have the cheapest carpet installation?", a: "Texas, Ohio, Indiana, Georgia and most Southern/Midwestern states have the lowest labor at $0.45-$1.75/sq ft. California, New York and Hawaii are highest at $0.80-$2.50/sq ft." },
      { q: "Has carpet cost gone up in 2026?", a: "Prices move with yarn and petrochemical costs, installer wages and regional demand, so quotes change from season to season. We do not publish a year-over-year percentage because we do not track one; confirm current pricing with a written local quote." },
      { q: "Is per-square-foot pricing the same for stairs?", a: "No — stairs are priced per step ($20-$70 each), not per sq ft. The labor is 3-4x more complex per sq ft than flat rooms." },
    ],
  },
  { path: "/99-dollar-carpet-installation-near-me/", component: "CheapInstallPage", category: "guide",
    title: "$99 Carpet Installation Near Me & Cheap Carpet Deals (2026)",
    description: "Find $99 carpet installation deals, affordable carpet brands, and the cheapest place to buy carpet in 2026. Plus a free cost calculator.",
    h1: "$99 Carpet Installation & Cheap Carpet Deals (2026)",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/lowes-vs-home-depot-carpet-installation/", "/best-carpet-retailers-compared/", "/lowes-carpet-installation-cost-calculator/", "/carpet-installation-cost-per-square-foot/"],
    aeo: [
      { q: "Where can I find $99 carpet installation near me?", a: "Check big-box retailers' own installation pages and weekly ads. In December 2026 Lowe's advertised free carpet install with a $499 minimum purchase. Home Depot also runs install offers, and their terms change. Offers vary by store." },
      { q: "Is $99 carpet installation legit?", a: "Yes, but the $99 covers labor only on qualifying purchases. You still pay for the carpet, padding, and any extras like stairs or furniture moving." },
      { q: "What's the catch with $99 carpet installation?", a: "These offers cover basic labor only and usually need a minimum carpet purchase. Removal, stairs, furniture moving and some fees are often extra, so compare the full written quote." },
      { q: "When is the best time to buy carpet on sale?", a: "Retailers run carpet and install promotions at different times each year, often around holiday weekends. Watch weekly ads and compare the promo quote with a standard quote." },
      { q: "How many rooms does a $99 install cover?", a: "It depends on the offer. Some cover a whole home, others cap rooms or square footage. Read the offer details and confirm on the written quote." },
      { q: "Can I negotiate carpet install pricing?", a: "Yes — independent installers will often beat Lowe's/Home Depot quotes by 10-20%. Bring written competitor quotes and get 3+ bids before deciding." },
    ],
  },
  { path: "/cost-to-carpet-a-whole-house/", component: "WholeHousePage", category: "calculator",
    title: "Cost to Carpet a Whole House — 1500, 2000 sq ft (2026)",
    description: "Carpeting a 1,500 sq ft house costs $7,211-$11,583; 2,000 sq ft costs $9,614-$15,444 installed with standard carpet in 2026. Whole-house calculator inside.",
    h1: "Cost to Carpet a Whole House (1,000 / 1,500 / 2,000 sq ft)",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/multi-room-carpet-calculator/", "/carpet-cost-by-room-size/", "/carpet-installation-cost-per-square-foot/", "/stair-carpet-calculator/", "/carpet-replacement-cost/"],
    keyTakeaways: [
      "1,000 sq ft house: $4,807-$7,722 installed (standard carpet; $3,245-$13,255 across all tiers) (starter homes, condos).",
      "1,500 sq ft house: $7,211-$11,583 installed (standard carpet; $4,868-$19,883 all tiers) (typical mid-size home).",
      "2,000 sq ft house: $9,614-$15,444 installed (standard carpet; $6,490-$26,510 all tiers) (larger single-family).",
      "About 50-65% of US home square footage is carpeted — mostly bedrooms and stairs.",
      "Quoting all rooms in one job avoids repeat trip and minimum charges.",
    ],
    aeo: [
      { q: "How much does it cost to carpet a 1,500 sq ft house?", a: "Carpeting a 1,500 sq ft house costs $7,211-$11,583 installed in 2026 with standard carpet ($4,868-$19,883 across all tiers), including carpet, padding and pro labor across all rooms." },
      { q: "How much to carpet a 2,000 sq ft house?", a: "A 2,000 sq ft house costs $9,614-$15,444 to carpet installed in 2026 with standard carpet ($6,490-$26,510 across all tiers), depending on quality tier and number of stair steps." },
      { q: "What is the average cost to carpet 1000 sq ft?", a: "The cost to carpet 1000 sq ft is $4,807-$7,722 installed with standard carpet ($3,245-$13,255 across budget to premium). The estimate already includes 10% waste, so 1,000 sq ft of floor is priced as about 1,100 sq ft of carpet." },
      { q: "What percentage of a US home is typically carpeted?", a: "About 50-65% of US home square footage is carpeted — usually bedrooms, stairs, and basements. Kitchens, baths, entryways and most living rooms use hard flooring." },
      { q: "Can I finance whole-house carpet replacement?", a: "Yes — Lowe's and Home Depot offer 0% APR for 6-24 months on $299+ purchases. Empire Today offers in-house financing with credit approval." },
      { q: "Should I carpet the whole house at once?", a: "Usually yes. One job avoids repeat trip and minimum charges, keeps the dye lot consistent, and a larger order is more likely to meet the minimum purchase on free-install offers." },
    ],
  },
  { path: "/multi-room-carpet-calculator/", component: "MultiRoomPage", category: "calculator",
    title: "Multi-Room Carpet Calculator — How Much Carpet Do I Need?",
    description: "Add multiple rooms and get a single installed carpet estimate. Free multi-room carpet calculator with padding and labor included.",
    h1: "Multi-Room Carpet Calculator (2026)",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/cost-to-carpet-a-whole-house/", "/carpet-cost-by-room-size/", "/stair-carpet-calculator/", "/carpet-installation-cost-per-square-foot/"],
    aeo: [
      { q: "How do I calculate carpet for multiple rooms?", a: "Add the square footage of each room (length × width), add 10% for waste and seams, then multiply by your all-in $/sq ft tier (budget $3.25-$4.81, standard $4.81-$7.72, premium $7.72-$13.26)." },
      { q: "Should I order carpet for all rooms at once?", a: "Yes — ordering all rooms in one job ensures dye-lot match across the home and saves on trip fees ($75-$150 per visit)." },
      { q: "How do I handle rooms with closets or angles?", a: "Measure the largest rectangular footprint, then add the closet/alcove dimensions separately. Round each room up to the nearest foot before adding 10% waste." },
      { q: "Can I use different carpets in different rooms?", a: "Yes — but use the same brand/line in connecting rooms to keep transitions clean. Bedrooms can use lower-grade carpet than family rooms and hallways." },
      { q: "How much carpet do I need for 4 bedrooms?", a: "4 standard 12x12 bedrooms = 576 sq ft, or ~634 sq ft of carpet with 10% waste. At the standard tier ($4.81-$7.72 per sq ft of floor), that's about $2,769-$4,448 total." },
      { q: "Do I need to add waste for each room separately?", a: "Yes — apply the 10% waste factor per room, not just to the total. Smaller rooms waste a higher % of carpet from a 12 ft roll." },
    ],
  },
  { path: "/best-carpet-retailers-compared/", component: "RetailersPage", category: "compare",
    title: "Best Carpet Retailers Compared — Lowe's, Home Depot, Costco (2026)",
    description: "What Lowe's, Home Depot, Costco, Empire Today and 50 Floor offer on carpet installation, their labor warranties, and the truth about 3 rooms for $399.",
    h1: "Best Carpet Retailers in 2026 — Side-by-Side Comparison",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/lowes-vs-home-depot-carpet-installation/", "/lowes-carpet-installation-cost-calculator/", "/99-dollar-carpet-installation-near-me/", "/carpet-installation-cost-per-square-foot/"],
    aeo: [
      { q: "Who is the best carpet retailer in the US?", a: "It depends on what matters to you. Home Depot states a lifetime labor warranty, Empire Today advertises next-day installation on in-stock styles in select areas, and Costco lists a 10% Shop Card on qualifying Shaw purchases (checked December 30, 2026). Compare written totals, since offers vary by location." },
      { q: "How much does Home Depot charge to install carpet?", a: "Home Depot prices the job after measuring your home. Our calculator's planning range is $4.81-$7.72 per sq ft installed with standard carpet and pad. Install offers can lower the labor cost on qualifying purchases." },
      { q: "What are \"3 rooms of carpet for $399\" deals?", a: "They are bundles that usually cap the total square feet and limit you to selected carpet. Ask whether pad, old carpet removal, furniture moving, stairs and tax are included. We did not find a $399 three-room price on 50 Floor's specials page on December 30, 2026." },
      { q: "Which retailer has the best carpet installation warranty?", a: "Of the sellers we checked, Home Depot states a lifetime labor warranty. Lowe's states a 1-year limited labor warranty and 50 Floor a one-year installation warranty. Empire Today offers a limited installation warranty." },
      { q: "Where is the cheapest place to buy carpet?", a: "No store is cheapest everywhere. In our calculator, local installers come out lowest and Costco next, but these are planning figures. Get at least three written quotes for the same rooms." },
      { q: "Does Costco install carpet?", a: "Costco sells Shaw carpet with installation through its flooring program and lists a 10% Costco Shop Card on qualifying purchases. A local dealer handles the job, so ask that dealer for the labor warranty and what the quote includes." },
      { q: "Is Empire Today worth it?", a: "Its main strengths are in-home shopping and fast scheduling. Discounts are taken from its own regular price, so compare its written total with two other quotes." },
      { q: "Should I use a local installer instead of a big-box store?", a: "A local installer can suit custom work or carpet you already own. Check reviews, insurance and the labor warranty in writing, because you deal with the installer directly if something goes wrong." },
    ],
  },
  { path: "/carpet-cost-and-installation-faq/", component: "FaqPage", category: "guide",
    title: "How Much Does Carpet Cost? Installation FAQ (2026)",
    description: "Answers to the top carpet installation cost questions for 2026 — room sizes, stairs, Lowe's vs Home Depot, padding, removal and more.",
    h1: "How Much Does Carpet Cost? Carpet Installation FAQ",
    geo: US, priority: "0.6", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-per-square-foot/", "/carpet-cost-by-room-size/", "/carpet-replacement-cost/", "/stair-carpet-calculator/", "/carpet-padding-cost-guide/"],
    aeo: [
      { q: "How much does carpet cost installed in 2026?", a: "Carpet costs $3.25-$13.26 per square foot installed in 2026 across the US — including carpet, padding, and professional labor." },
      { q: "What's the average cost to carpet a 3-bedroom house?", a: "$5,768-$13,900 installed with standard carpet for 1,200-1,800 sq ft of carpeted area ($3,894-$23,859 across all tiers), before stairs." },
      { q: "How long does carpet last?", a: "Residential carpet lasts 7-12 years; high-traffic areas 5-7 years; bedrooms up to 15 years with care." },
      { q: "Is Lowe's or Home Depot cheaper for carpet?", a: "In our calculator Lowe's comes out about 5% cheaper; Home Depot advertises a lifetime labor warranty versus Lowe's 1-year limited labor warranty." },
      { q: "Does carpet installation include padding?", a: "Yes — standard installed pricing includes 6-8 lb residential rebond pad ($0.30-$0.80/sq ft). Premium memory-foam pad is a $0.50-$1.20/sq ft upgrade." },
      { q: "How much does $99 carpet installation actually cost?", a: "The $99 covers labor only. For 1,000 sq ft of budget carpet, carpet and pad alone run about $2,750-$4,000 before removal or stairs, so the real total is in the thousands." },
    ],
  },
  // ── Policy / trust pages (required for AdSense + E-E-A-T) ──
  // ── Newly added keyword-rich pages (no year in slug) ──
  { path: "/commercial-carpet-installation-cost/", component: "CommercialPage", category: "calculator",
    title: "Commercial Carpet Installation Cost — Prices Installed, Tile vs Broadloom",
    description: "Commercial carpet installation costs $2.25-$6.23/sq ft installed in the US — offices, retail, churches, gyms. Free calculator + tile vs broadloom pricing.",
    h1: "Commercial Carpet Installation Cost Calculator",
    geo: US, priority: "0.8", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-per-square-foot/", "/carpet-padding-cost-guide/", "/carpet-vs-hardwood-flooring-cost/", "/multi-room-carpet-calculator/"],
    summary: "Commercial carpet installation costs $2.25-$6.23 per square foot installed in the US, including glue-down or double-stick labor, contract-grade broadloom or carpet tile, and 6-8 lb commercial cushion where required. Carpet tile runs $2.85-$6.23/sq ft installed and broadloom $2.25-$5.05.",
    keyTakeaways: [
      "Commercial carpet installed: $2.25-$6.23/sq ft (glue-down) vs $3.25-$13.26 residential.",
      "Carpet tile: $2.85-$6.23/sq ft installed; broadloom: $2.25-$5.05 installed.",
      "Commercial glue-down labor: $0.60-$1.50/sq ft (vs $0.50-$2.00 residential).",
      "Contract-grade nylon 26-32 oz face weight — rated for 5-10 year commercial wear.",
      "After-hours install adds 20-40% but avoids business downtime.",
    ],
    commonErrors: [
      { mistake: "Using residential carpet in an office", fix: "Spec commercial-grade solution-dyed nylon rated for 100k+ traffic cycles. Residential carpet fails in 12-24 months in office use." },
      { mistake: "Skipping moisture testing on slab", fix: "Concrete slabs need calcium-chloride or RH testing before glue-down. High moisture voids adhesive warranties." },
      { mistake: "Choosing broadloom for a modular office", fix: "Carpet tile is 20-30% cheaper to replace section-by-section as furniture layouts change." },
    ],
    aeo: [
      { q: "How much does commercial carpet installation cost?", a: "Commercial carpet installation costs $2.25-$6.23 per square foot installed in 2026: carpet tile $2.85-$6.23 and broadloom $2.25-$5.05." },
      { q: "Is commercial carpet cheaper than residential?", a: "Yes — commercial glue-down labor is about $0.60-$1.50/sq ft in our calculator, vs $0.50-$2.00 for residential installs. Contract-grade carpet material is also priced lower per sq ft than premium residential." },
      { q: "Should I use carpet tile or broadloom for my office?", a: "Carpet tile ($2.85-$6.23/sq ft installed) is easier to replace and better for open-plan offices that change layouts. Broadloom ($2.25-$5.05) gives a seamless look and lower up-front cost." },
      { q: "How long does commercial carpet last?", a: "Contract-grade nylon (26-32 oz face weight) lasts 5-10 years in offices and 3-7 years in high-traffic retail. Solution-dyed fibers extend life 20-30%." },
      { q: "Can commercial carpet be installed after hours?", a: "Yes. Most commercial installers work nights and weekends for a 20-40% premium to avoid business downtime. Adhesives typically cure in 12-24 hours before furniture reinstall." },
      { q: "Do churches, gyms and schools use commercial carpet?", a: "Yes — high-traffic assembly spaces use direct glue-down commercial carpet or carpet tile rated for 100k+ traffic cycles, typically in the $2.25-$6.23/sq ft installed range." },
    ],
  },
  { path: "/carpet-vs-hardwood-flooring-cost/", component: "CarpetVsHardwoodPage", category: "compare",
    title: "Carpet vs Hardwood Flooring Cost — Which Is Cheaper?",
    description: "Carpet costs $3.25-$13.26/sq ft installed; hardwood $8-$25/sq ft installed. See lifetime cost, resale value, and where each floor wins in a US home.",
    h1: "Carpet vs Hardwood Flooring Cost Compared",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-per-square-foot/", "/carpet-padding-cost-guide/", "/carpet-cost-by-room-size/", "/carpet-replacement-cost/"],
    summary: "Carpet costs $3.25-$13.26 per square foot installed; solid hardwood costs $8-$25 per square foot installed. Carpet is usually much cheaper up front, while hardwood typically lasts longer and is often preferred by buyers.",
    keyTakeaways: [
      "Carpet installed: $3.25-$13.26/sq ft. Hardwood installed: $8-$25/sq ft.",
      "Carpet is a softer floor that is replaced periodically; hardwood is a long-lived floor that can be refinished.",
      "Buyer preferences vary by market; ask a local agent how each floor is received.",
      "Carpet wins on bedrooms, basements, and sound absorption.",
      "Hardwood wins on living areas, allergies, and long-term ROI.",
    ],
    aeo: [
      { q: "Is carpet or hardwood cheaper to install?", a: "Carpet is usually cheaper up front. Carpet averages $3.25-$13.26/sq ft installed; hardwood averages $8-$25/sq ft installed in 2026." },
      { q: "Does hardwood add more resale value than carpet?", a: "It depends on the local market. Many buyers prefer hardwood, while carpet is often chosen for bedrooms. A local real estate agent can tell you how each is received in your area." },
      { q: "Which lasts longer, carpet or hardwood?", a: "Hardwood can be sanded and refinished, so it typically outlasts carpet, which is usually replaced once it is worn, stained or matted. Actual lifespan depends on traffic, quality and care." },
      { q: "Should I put carpet or hardwood in bedrooms?", a: "Carpet is warmer, quieter and cheaper for bedrooms. Hardwood is more allergy-friendly and easier to clean — both are common in US bedrooms." },
      { q: "Can I mix carpet and hardwood in the same house?", a: "Yes — the most common US layout is hardwood in living/dining/kitchen and carpet in bedrooms, stairs and basements. Use matching T-molding transitions." },
    ],
  },
  { path: "/carpet-padding-cost-guide/", component: "PaddingPage", category: "guide",
    title: "Carpet Padding Cost Guide — Density, Thickness & Price/Sq Ft",
    description: "Carpet padding costs $0.30-$1.20 per square foot in 2026. See rebond vs memory foam pricing, density (6-10 lb), and warranty requirements.",
    h1: "Carpet Padding Cost Guide",
    geo: US, priority: "0.7", changefreq: "monthly",
    relatedSlugs: ["/carpet-installation-cost-per-square-foot/", "/carpet-vs-hardwood-flooring-cost/", "/carpet-replacement-cost/", "/carpet-cost-by-room-size/", "/commercial-carpet-installation-cost/"],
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
    description: "How the estimates are produced, how corrections are handled, and how the site is funded.",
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

  "/stair-carpet-calculator/": {
    h2: "How Much to Carpet 13 Stairs — Per-Step Pricing Explained",
    intro: "This stair carpet cost calculator prices carpet, stair-rated pad and labor per step, so you can see the real cost to carpet a staircase before you get quotes.",
  },
  "/carpet-cost-by-room-size/": {
    h2: "How Much to Carpet a 10x12, 12x12, 15x15 or 20x20 Room",
    intro: "Carpet cost by room size runs about $577–$927 for a 10x12 room and $692–$1,112 for a 12x12 with standard carpet in 2026, with seams and roll width explained for larger rooms.",
  },
  "/carpet-replacement-cost/": {
    h2: "What It Costs to Replace Carpet, Including Removal and Haul-Away",
    intro: "Carpet replacement cost is the price of new carpet, pad and installation plus removal of the old floor: about $692–$1,112 for a 12x12 room with standard carpet before removal, and about $1,006–$1,426 with removal and furniture moving.",
  },
  "/lowes-vs-home-depot-carpet-installation/": {
    h2: "Labor Rates, Install Promos, Warranty and Scheduling Compared",
    intro: "Lowe's vs Home Depot carpet installation: Lowe's labor runs $0.50–$2.00/sq ft and Home Depot $0.60–$2.10/sq ft in 2026, with different promos and warranties.",
  },
  "/lowes-carpet-installation-cost-calculator/": {
    h2: "Lowe's Carpet Estimate — Prices With Installation and $99 Promos",
    intro: "This Lowe's carpet installation cost comparison covers Lowe's carpet with installation using published 2026 labor bands of $0.50–$2.00 per square foot.",
  },
  "/carpet-installation-cost-per-square-foot/": {
    h2: "Carpet Price per Sq Yard and per Square Meter Conversions",
    intro: "Carpet installation cost per square foot is $0.50–$2.00 for labor and $3.25–$13.26 all-in with carpet and pad across the US in 2026.",
  },
  "/99-dollar-carpet-installation-near-me/": {
    h2: "Who Runs $99 Install Promos and What the Fine Print Excludes",
    intro: "Looking for $99 carpet installation near me? Big-box retailers advertise $99 and free-install offers with minimum purchases — here's what they cover and what costs extra.",
  },


  "/cost-to-carpet-a-whole-house/": {
    h2: "Whole-Home Carpet Pricing for 1,000, 1,500 and 2,000 Sq Ft Homes",
    intro: "The cost to carpet a whole house is $7,211–$11,583 for 1,500 sq ft and $9,614–$15,444 for 2,000 sq ft installed in 2026 with standard carpet, including carpet, pad and labor.",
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
    intro: "Commercial carpet installation cost is $2.25–$6.23 per square foot installed for offices, retail, churches and gyms, using glue-down or double-stick labor.",
  },
  "/carpet-vs-hardwood-flooring-cost/": {
    h2: "Up-Front Price, Lifespan and Resale Value Side by Side",
    intro: "Carpet vs hardwood flooring cost: carpet is $3.25–$13.26 per sq ft installed and hardwood $8–$25, but hardwood typically lasts longer.",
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
  const parts = text.match(/.+?[.!?](?=\s+[A-Z0-9$]|\s*$)/g);
  if (!parts) return text;
  return parts.slice(0, 2).join(" ").trim();
}
