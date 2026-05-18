import { SeoPageShell } from "@/components/SeoPageShell";
import { FlagshipCalculator } from "@/components/FlagshipCalculator";
import { StairCalculatorSection } from "@/components/StairCalculatorSection";
import { MultiRoomCalculator } from "@/components/MultiRoomCalculator";
import { CarpetComparisonTool } from "@/components/CarpetComparisonTool";
import { RetailerComparison } from "@/components/RetailerComparison";
import { FAQ } from "@/components/FAQ";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { AeoBlock } from "@/components/AeoBlock";
import { getRoute } from "@/lib/routes";

const Prose = ({ children }: { children: React.ReactNode }) => (
  <div className="prose prose-lg max-w-none mt-6 space-y-4 text-foreground/90 leading-relaxed">
    {children}
  </div>
);

const GeoNote = () => (
  <p className="mt-4 text-xs text-muted-foreground">
    Pricing reflects 2026 US national averages. Local labor rates in CA, NY, MA and HI typically run 10-25% higher; TX, FL, GA, OH and most of the Midwest run 5-15% lower than the national average.
  </p>
);

// ============================================================
// /carpet-installation-cost-calculator/
// ============================================================
export const CalculatorPage = () => {
  const r = getRoute("/carpet-installation-cost-calculator/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Free 2026 carpet cost estimator with rooms, stairs and whole-house modes — instant results, no signup.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>How the carpet cost calculator works</h2>
        <p>Enter your room dimensions in feet, choose a quality tier (Budget $2-3/sq ft, Standard $3-5, Premium $5-9), pick professional or DIY installation, and get your installed total in seconds. We add 10% for waste and seams automatically.</p>
        <h2>2026 US carpet installation cost — at a glance</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Room size</th><th className="text-left p-2">Budget</th><th className="text-left p-2">Standard</th><th className="text-left p-2">Premium</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">10×12 (120 sq ft)</td><td className="p-2">$420-$600</td><td className="p-2">$600-$840</td><td className="p-2">$840-$1,080</td></tr>
            <tr className="border-b"><td className="p-2">12×12 (144 sq ft)</td><td className="p-2">$500-$720</td><td className="p-2">$720-$1,000</td><td className="p-2">$1,000-$1,300</td></tr>
            <tr className="border-b"><td className="p-2">15×15 (225 sq ft)</td><td className="p-2">$790-$1,125</td><td className="p-2">$1,125-$1,575</td><td className="p-2">$1,575-$2,030</td></tr>
            <tr className="border-b"><td className="p-2">20×20 (400 sq ft)</td><td className="p-2">$1,400-$2,000</td><td className="p-2">$2,000-$2,800</td><td className="p-2">$2,800-$3,600</td></tr>
            <tr className="border-b"><td className="p-2">Whole house 1,500 sq ft</td><td className="p-2">$5,250-$7,500</td><td className="p-2">$7,500-$10,500</td><td className="p-2">$10,500-$13,500</td></tr>
            <tr><td className="p-2">13 stairs</td><td className="p-2">$260-$390</td><td className="p-2">$455-$715</td><td className="p-2">$780-$910</td></tr>
          </tbody>
        </table>
        <GeoNote />
        <h2>What's included in the estimate</h2>
        <ul className="list-disc pl-6"><li>Carpet material cost (per sq ft × room size + 10% waste)</li><li>Padding cost ($0.30-$0.80/sq ft)</li><li>Professional installation ($0.50-$2.00/sq ft labor)</li><li>Optional stair carpeting ($20-$70 per step)</li></ul>
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /stair-carpet-calculator/
// ============================================================
export const StairsPage = () => {
  const r = getRoute("/stair-carpet-calculator/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Carpeting 13 stairs costs <strong>$260-$910</strong> installed in 2026 — that's $20-$70 per step with standard carpet, padding and labor.</p>
      <div className="mt-6"><StairCalculatorSection /></div>
      <Prose>
        <h2>2026 stair carpet cost per step (US averages)</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Stair type</th><th className="text-left p-2">Per step</th><th className="text-left p-2">13 stairs total</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">Budget carpet, straight stairs</td><td className="p-2">$20-$30</td><td className="p-2">$260-$390</td></tr>
            <tr className="border-b"><td className="p-2">Standard carpet, full wrap</td><td className="p-2">$35-$55</td><td className="p-2">$455-$715</td></tr>
            <tr className="border-b"><td className="p-2">Premium wool, pie / winder</td><td className="p-2">$60-$100</td><td className="p-2">$780-$1,300</td></tr>
            <tr><td className="p-2">Stair runner with rods</td><td className="p-2">$40-$80</td><td className="p-2">$520-$1,040</td></tr>
          </tbody>
        </table>
        <GeoNote />
        <h2>How many sq ft of carpet for 13 stairs?</h2>
        <p>A standard 13-step staircase needs about 25-35 sq ft of carpet for full coverage and 18-22 sq ft for a runner with exposed sides. Each tread + riser ≈ 2 sq ft, plus 10% waste.</p>
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// Room pages
// ============================================================
const RoomPage = ({ slug, sqft, lo, hi, budgetLo, budgetHi, midLo, midHi, premLo, premHi }: { slug: string; sqft: number; lo: number; hi: number; budgetLo: number; budgetHi: number; midLo: number; midHi: number; premLo: number; premHi: number; }) => {
  const r = getRoute(slug);
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">A room this size ({sqft} sq ft) costs <strong>${lo.toLocaleString()}-${hi.toLocaleString()}</strong> to carpet installed in 2026.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Cost breakdown by quality tier (2026)</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Tier</th><th className="text-left p-2">$/sq ft installed</th><th className="text-left p-2">Total ({sqft} sq ft)</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">Budget polyester</td><td className="p-2">$3.50-$5.00</td><td className="p-2">${budgetLo.toLocaleString()}-${budgetHi.toLocaleString()}</td></tr>
            <tr className="border-b"><td className="p-2">Standard nylon</td><td className="p-2">$5.00-$7.00</td><td className="p-2">${midLo.toLocaleString()}-${midHi.toLocaleString()}</td></tr>
            <tr><td className="p-2">Premium wool / patterned</td><td className="p-2">$7.00-$9.00</td><td className="p-2">${premLo.toLocaleString()}-${premHi.toLocaleString()}</td></tr>
          </tbody>
        </table>
        <GeoNote />
        <h2>What affects the price?</h2>
        <p>Carpet fiber (polyester cheapest, nylon mid, wool premium), pile style (frieze, plush, berber), padding thickness (6-8 lb residential standard), and old carpet removal ($0.25-$0.50/sq ft) all change the final installed price.</p>
        <h2>Tips to save money</h2>
        <ul className="list-disc pl-6"><li>Check Lowe's & Home Depot for $99 / $159 install promotions</li><li>Buy carpet during Memorial Day, July 4th, Labor Day & Black Friday sales</li><li>Get 3+ quotes — local installers often beat big-box pricing 10-20%</li><li>Skip premium padding upgrades for low-traffic bedrooms</li></ul>
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

export const Room10x12Page = () => <RoomPage slug="/10x12-room-carpet-cost/" sqft={120} lo={420} hi={1080} budgetLo={420} budgetHi={600} midLo={600} midHi={840} premLo={840} premHi={1080} />;
export const Room12x12Page = () => <RoomPage slug="/12x12-room-carpet-cost/" sqft={144} lo={500} hi={1300} budgetLo={500} budgetHi={720} midLo={720} midHi={1000} premLo={1000} premHi={1300} />;
export const Room15x15Page = () => <RoomPage slug="/15x15-room-carpet-cost/" sqft={225} lo={790} hi={2030} budgetLo={790} budgetHi={1125} midLo={1125} midHi={1575} premLo={1575} premHi={2030} />;
export const Room20x20Page = () => <RoomPage slug="/20x20-room-carpet-cost/" sqft={400} lo={1400} hi={3600} budgetLo={1400} budgetHi={2000} midLo={2000} midHi={2800} premLo={2800} premHi={3600} />;

// ============================================================
// /lowes-vs-home-depot-carpet-installation/
// ============================================================
export const LowesVsHomeDepotPage = () => {
  const r = getRoute("/lowes-vs-home-depot-carpet-installation/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Side-by-side 2026 pricing for carpet installation labor, materials and promotions at Lowe's and Home Depot.</p>
      <div className="mt-6"><CarpetComparisonTool /></div>
      <Prose>
        <h2>2026 installation cost per square foot — head to head</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Retailer</th><th className="text-left p-2">Labor $/sq ft</th><th className="text-left p-2">All-in installed</th><th className="text-left p-2">Promo floor</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">Lowe's</td><td className="p-2">$0.50-$2.00</td><td className="p-2">$3.30-$8.55</td><td className="p-2">$99 whole-home</td></tr>
            <tr className="border-b"><td className="p-2">Home Depot</td><td className="p-2">$0.60-$2.10</td><td className="p-2">$3.50-$8.85</td><td className="p-2">$159 whole-home</td></tr>
            <tr className="border-b"><td className="p-2">Costco (member)</td><td className="p-2">$0.45-$1.80</td><td className="p-2">$3.20-$8.20</td><td className="p-2">Shaw exclusive</td></tr>
            <tr><td className="p-2">Local independent</td><td className="p-2">$1.00-$3.50</td><td className="p-2">$3.80-$11.00</td><td className="p-2">Negotiable</td></tr>
          </tbody>
        </table>
        <GeoNote />
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /lowes-carpet-installation-cost-calculator/
// ============================================================
export const LowesPage = () => {
  const r = getRoute("/lowes-carpet-installation-cost-calculator/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Lowe's charges <strong>$0.50-$2.00 per sq ft</strong> for carpet installation labor in 2026 — see the all-in installed cost below.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Lowe's carpet install — 2026 line-item costs</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Line item</th><th className="text-left p-2">2026 price</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">Labor (install only)</td><td className="p-2">$0.50-$2.00 / sq ft</td></tr>
            <tr className="border-b"><td className="p-2">Padding (6-8 lb)</td><td className="p-2">$0.30-$0.80 / sq ft</td></tr>
            <tr className="border-b"><td className="p-2">Carpet (budget → premium)</td><td className="p-2">$1.00-$7.00 / sq ft</td></tr>
            <tr className="border-b"><td className="p-2">Old carpet removal</td><td className="p-2">$0.25-$0.50 / sq ft</td></tr>
            <tr><td className="p-2">Whole-home install promo</td><td className="p-2">$99 (qualifying)</td></tr>
          </tbody>
        </table>
        <GeoNote />
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /carpet-installation-cost-per-square-foot-2026/
// ============================================================
export const CostPerSqFtPage = () => {
  const r = getRoute("/carpet-installation-cost-per-square-foot-2026/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Carpet installation in 2026 costs <strong>$0.50-$2.00/sq ft labor</strong> and <strong>$3.50-$11/sq ft installed</strong> nationwide.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Cost per sq ft by US region (2026)</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Region</th><th className="text-left p-2">Labor $/sq ft</th><th className="text-left p-2">All-in installed</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">Northeast (NY, MA, NJ)</td><td className="p-2">$0.75-$2.50</td><td className="p-2">$4.00-$11.00</td></tr>
            <tr className="border-b"><td className="p-2">West Coast (CA, WA, OR)</td><td className="p-2">$0.80-$2.50</td><td className="p-2">$4.20-$11.00</td></tr>
            <tr className="border-b"><td className="p-2">Midwest (OH, IL, MI)</td><td className="p-2">$0.45-$1.75</td><td className="p-2">$3.30-$8.00</td></tr>
            <tr className="border-b"><td className="p-2">South (TX, FL, GA)</td><td className="p-2">$0.50-$1.85</td><td className="p-2">$3.50-$8.50</td></tr>
            <tr><td className="p-2">Mountain (CO, AZ, UT)</td><td className="p-2">$0.55-$1.90</td><td className="p-2">$3.60-$9.00</td></tr>
          </tbody>
        </table>
        <GeoNote />
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /99-dollar-carpet-installation-near-me/
// ============================================================
export const CheapInstallPage = () => {
  const r = getRoute("/99-dollar-carpet-installation-near-me/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Find legitimate $99 carpet install deals across the US — what's actually included, what's extra, and when to buy.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Where $99 install promos run (2026)</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Retailer</th><th className="text-left p-2">Promo</th><th className="text-left p-2">Typical window</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">Lowe's</td><td className="p-2">$99 whole-home install</td><td className="p-2">Memorial Day, July 4th, Labor Day, Black Friday</td></tr>
            <tr className="border-b"><td className="p-2">Home Depot</td><td className="p-2">$159 whole-home install</td><td className="p-2">Spring Pro event, holiday weeks</td></tr>
            <tr className="border-b"><td className="p-2">Empire Today</td><td className="p-2">50% off install</td><td className="p-2">Year-round</td></tr>
            <tr><td className="p-2">Costco</td><td className="p-2">Member Shaw deals</td><td className="p-2">Quarterly</td></tr>
          </tbody>
        </table>
        <GeoNote />
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /3-rooms-of-carpet-for-399-deals/
// ============================================================
export const ThreeRooms399Page = () => {
  const r = getRoute("/3-rooms-of-carpet-for-399-deals/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">The popular "3 rooms of carpet for $399" promo — what's included, what's extra, and the real installed total.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>What $399 actually buys you (2026)</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Included</th><th className="text-left p-2">NOT included</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">Up to 360 sq ft builder-grade polyester</td><td className="p-2">Stairs (+$20-$40/step)</td></tr>
            <tr className="border-b"><td className="p-2">Basic 6 lb rebond pad</td><td className="p-2">Hallways / closets (+$50-$120)</td></tr>
            <tr className="border-b"><td className="p-2">Standard install in 3 rooms</td><td className="p-2">Premium pad upgrade (+$80-$150)</td></tr>
            <tr><td className="p-2">Old carpet removal</td><td className="p-2">Carpet upgrade (+$300-$600)</td></tr>
          </tbody>
        </table>
        <GeoNote />
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /carpet-replacement-cost-calculator/
// ============================================================
export const ReplaceCarpetPage = () => {
  const r = getRoute("/carpet-replacement-cost-calculator/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Replacing carpet costs <strong>$3.50-$11/sq ft</strong> in 2026 including removal, disposal and new install.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Carpet replacement cost breakdown (2026)</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">Step</th><th className="text-left p-2">2026 price</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">Old carpet removal</td><td className="p-2">$0.25-$0.50 / sq ft</td></tr>
            <tr className="border-b"><td className="p-2">Haul-away / disposal</td><td className="p-2">$50-$150 flat</td></tr>
            <tr className="border-b"><td className="p-2">New pad (6-8 lb)</td><td className="p-2">$0.30-$0.80 / sq ft</td></tr>
            <tr className="border-b"><td className="p-2">New carpet</td><td className="p-2">$1.00-$7.00 / sq ft</td></tr>
            <tr><td className="p-2">Install labor</td><td className="p-2">$0.50-$2.00 / sq ft</td></tr>
          </tbody>
        </table>
        <GeoNote />
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /cost-to-carpet-a-whole-house/
// ============================================================
export const WholeHousePage = () => {
  const r = getRoute("/cost-to-carpet-a-whole-house/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Whole-house carpet installation costs in 2026 — by square footage, with multi-room calculator below.</p>
      <div className="mt-6"><MultiRoomCalculator /></div>
      <Prose>
        <h2>Whole-house cost by size (2026 US averages)</h2>
        <table className="w-full border-collapse text-sm">
          <thead><tr className="border-b bg-secondary/30"><th className="text-left p-2">House size</th><th className="text-left p-2">Budget</th><th className="text-left p-2">Standard</th><th className="text-left p-2">Premium</th></tr></thead>
          <tbody>
            <tr className="border-b"><td className="p-2">1,000 sq ft</td><td className="p-2">$3,500</td><td className="p-2">$5,500</td><td className="p-2">$9,000</td></tr>
            <tr className="border-b"><td className="p-2">1,500 sq ft</td><td className="p-2">$5,250</td><td className="p-2">$8,250</td><td className="p-2">$13,500</td></tr>
            <tr className="border-b"><td className="p-2">2,000 sq ft</td><td className="p-2">$7,000</td><td className="p-2">$11,000</td><td className="p-2">$18,000</td></tr>
            <tr><td className="p-2">2,500 sq ft</td><td className="p-2">$8,750</td><td className="p-2">$13,750</td><td className="p-2">$22,500</td></tr>
          </tbody>
        </table>
        <GeoNote />
      </Prose>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /multi-room-carpet-calculator/
// ============================================================
export const MultiRoomPage = () => {
  const r = getRoute("/multi-room-carpet-calculator/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Add multiple rooms to get one combined installed carpet estimate — pad and labor included.</p>
      <div className="mt-6"><MultiRoomCalculator /></div>
      <Prose>
        <h2>How to calculate multi-room carpet costs</h2>
        <ol className="list-decimal pl-6"><li>Measure each room's length × width in feet.</li><li>Add 10% to each room for waste, seams and pattern matching.</li><li>Multiply total sq ft × your $/sq ft tier (Budget $3.50, Standard $5.50, Premium $9.00 all-in).</li><li>Add $20-$70 per stair step if applicable.</li></ol>
        <GeoNote />
      </Prose>
      {r.aeo && <AeoBlock qa={r.aeo} />}
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /best-carpet-retailers-compared/
// ============================================================
export const RetailersPage = () => {
  const r = getRoute("/best-carpet-retailers-compared/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Compare carpet retailers across price, install fees, financing, and warranty.</p>
      <div className="mt-6"><RetailerComparison /></div>
      {r.aeo && <AeoBlock qa={r.aeo} />}
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /carpet-cost-and-installation-faq/
// ============================================================
export const FaqPage = () => {
  const r = getRoute("/carpet-cost-and-installation-faq/");
  return (
    <SeoPageShell route={r}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <FAQ />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};
