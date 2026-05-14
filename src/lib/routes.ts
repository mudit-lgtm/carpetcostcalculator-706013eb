// Single source of truth for all routes — used by SEO component, sitemap generator, and prerender script.

export const SITE_URL = "https://carpetcostcalculator.vercel.app";

export interface RouteMeta {
  path: string;          // "/stairs/"
  component: string;     // page component name (informational)
  title: string;         // <title>
  description: string;   // <meta name="description">
  h1?: string;
  keywords?: string;
  faq?: { q: string; a: string }[];
  priority?: string;
  changefreq?: "daily" | "weekly" | "monthly";
}

export const ROUTES: RouteMeta[] = [
  {
    path: "/",
    component: "Index",
    title: "Carpet Installation Cost Calculator 2026 | Free Estimator (US)",
    description: "Free carpet installation cost calculator. Get instant 2026 estimates for rooms, stairs, and whole homes. Compare Lowe's & Home Depot prices.",
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    path: "/calculator/",
    component: "CalculatorPage",
    title: "Carpet Cost Calculator — Rooms, Stairs & Whole House (2026)",
    description: "Use our free carpet cost calculator. Enter room size or stairs and get an instant 2026 carpet + padding + installation estimate.",
    h1: "Carpet Cost Calculator",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/stairs/",
    component: "StairsPage",
    title: "How Much to Carpet 13 Stairs? Free 2026 Stair Carpet Calculator",
    description: "Carpeting 13 stairs costs $260-$910 in 2026. Use our free stair carpet calculator for runners, full coverage and labor estimates.",
    h1: "How Much Does It Cost to Carpet 13 Stairs?",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/10x12-room/",
    component: "Room10x12Page",
    title: "Cost to Carpet a 10x12 Room (2026) — Free Estimate",
    description: "A 10x12 room (120 sq ft) costs $420-$1,080 to carpet installed in 2026. See full breakdown & calculator for budget, mid and premium carpet.",
    h1: "How Much Does It Cost to Carpet a 10×12 Room?",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/12x12-room/",
    component: "Room12x12Page",
    title: "Cost to Carpet a 12x12 Room (2026) — Calculator & Prices",
    description: "A 12x12 room (144 sq ft) costs $500-$1,300 carpeted in 2026. Get instant estimates with padding and pro installation included.",
    h1: "How Much Does It Cost to Carpet a 12×12 Room?",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/15x15-room/",
    component: "Room15x15Page",
    title: "Cost to Carpet a 15x15 Room (2026) — Free Calculator",
    description: "A 15x15 room (225 sq ft) costs $790-$2,030 installed in 2026. Calculate your exact carpet + padding + labor cost in seconds.",
    h1: "How Much Does It Cost to Carpet a 15×15 Room?",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/20x20-room/",
    component: "Room20x20Page",
    title: "Cost to Carpet a 20x20 Room (2026) — Calculator & Estimate",
    description: "A 20x20 room (400 sq ft) costs $1,400-$3,600 to carpet installed in 2026. See pricing tiers and a free instant calculator.",
    h1: "How Much Does It Cost to Carpet a 20×20 Room?",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/lowes-vs-home-depot/",
    component: "LowesVsHomeDepotPage",
    title: "Lowe's vs Home Depot Carpet Installation Cost (2026)",
    description: "Compare 2026 Lowe's vs Home Depot carpet installation costs per square foot, install fees, financing & warranty side by side.",
    h1: "Lowe's vs Home Depot Carpet Installation — 2026 Price Comparison",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/lowes-carpet-installation/",
    component: "LowesPage",
    title: "Lowe's Carpet Installation Cost per Sq Ft (2026)",
    description: "Lowe's charges $0.50-$2.00/sq ft for carpet installation in 2026. See full installed cost (carpet + pad + labor) with examples.",
    h1: "Lowe's Carpet Installation Cost (2026 Guide)",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/installation-cost-per-sq-ft/",
    component: "CostPerSqFtPage",
    title: "Carpet Installation Cost per Square Foot (2026)",
    description: "2026 carpet installation costs $0.50-$2.00/sq ft for labor; $3.50-$9.00/sq ft installed with carpet and padding. See full breakdown.",
    h1: "Carpet Installation Cost per Square Foot (2026)",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/cheap-carpet-installation/",
    component: "CheapInstallPage",
    title: "$99 Carpet Installation & Cheap Carpet Deals Near You (2026)",
    description: "Find $99 carpet installation deals, affordable carpet brands and the cheapest place to buy carpet in 2026. Plus a free cost calculator.",
    h1: "Cheap Carpet Installation & $99 Carpet Deals (2026)",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/3-rooms-carpet-399/",
    component: "ThreeRooms399Page",
    title: "3 Rooms of Carpet for $399 — What's Included? (2026)",
    description: "What you actually get with '3 rooms of carpet for $399' deals in 2026 — square footage limits, padding, install fees and the real total.",
    h1: "'3 Rooms of Carpet for $399' Deals — Real Cost Explained",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/replace-carpet-cost/",
    component: "ReplaceCarpetPage",
    title: "Carpet Replacement Cost Calculator (2026) — Removal + New Carpet",
    description: "Replacing carpet costs $3.50-$11/sq ft installed in 2026 including old carpet removal & disposal. Free replacement cost calculator inside.",
    h1: "Carpet Replacement Cost Calculator (2026)",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/whole-house/",
    component: "WholeHousePage",
    title: "Cost to Carpet a Whole House — 1500, 2000 sq ft (2026)",
    description: "Carpeting a 1,500 sq ft house costs $5,250-$13,500; 2,000 sq ft costs $7,000-$18,000 installed in 2026. Whole-house calculator inside.",
    h1: "Cost to Carpet a Whole House (1,000 / 1,500 / 2,000 sq ft)",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/multi-room/",
    component: "MultiRoomPage",
    title: "Multi-Room Carpet Calculator — How Much Carpet Do I Need?",
    description: "Add multiple rooms and get a single installed carpet estimate. Free multi-room carpet calculator with padding and labor included.",
    h1: "Multi-Room Carpet Calculator",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/retailers/",
    component: "RetailersPage",
    title: "Best Carpet Retailers Compared — Lowe's, Home Depot, Costco (2026)",
    description: "Compare 2026 prices, install fees, financing and warranty across Lowe's, Home Depot, Costco, Empire Today and local contractors.",
    h1: "Best Carpet Retailers in 2026 — Side-by-Side Comparison",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/faq/",
    component: "FaqPage",
    title: "Carpet Cost FAQ — Installation, Stairs & Room Sizes (2026)",
    description: "Answers to the top carpet installation cost questions for 2026 — room sizes, stairs, Lowe's vs Home Depot, padding, removal and more.",
    h1: "Carpet Cost & Installation FAQ (2026)",
    priority: "0.6",
    changefreq: "monthly",
  },
];

export const getRoute = (path: string) => ROUTES.find(r => r.path === path)!;