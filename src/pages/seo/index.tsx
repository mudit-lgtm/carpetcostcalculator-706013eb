import { SeoPageShell } from "@/components/SeoPageShell";
import { FlagshipCalculator } from "@/components/FlagshipCalculator";
import { StairCalculatorSection } from "@/components/StairCalculatorSection";
import { MultiRoomCalculator } from "@/components/MultiRoomCalculator";
import { CarpetComparisonTool } from "@/components/CarpetComparisonTool";
import { RetailerComparison } from "@/components/RetailerComparison";
import { FAQ } from "@/components/FAQ";
import { getRoute } from "@/lib/routes";
import { Link } from "react-router-dom";

const InternalLinks = () => (
  <section className="mt-10 p-6 bg-secondary/30 rounded-lg">
    <h2 className="text-xl font-bold mb-3">Other Carpet Cost Calculators</h2>
    <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
      <li><Link className="text-primary hover:underline" to="/10x12-room/">10×12 room cost</Link></li>
      <li><Link className="text-primary hover:underline" to="/12x12-room/">12×12 room cost</Link></li>
      <li><Link className="text-primary hover:underline" to="/15x15-room/">15×15 room cost</Link></li>
      <li><Link className="text-primary hover:underline" to="/20x20-room/">20×20 room cost</Link></li>
      <li><Link className="text-primary hover:underline" to="/stairs/">Stair carpet cost</Link></li>
      <li><Link className="text-primary hover:underline" to="/whole-house/">Whole house cost</Link></li>
      <li><Link className="text-primary hover:underline" to="/lowes-vs-home-depot/">Lowe's vs Home Depot</Link></li>
      <li><Link className="text-primary hover:underline" to="/installation-cost-per-sq-ft/">Cost per sq ft</Link></li>
      <li><Link className="text-primary hover:underline" to="/cheap-carpet-installation/">Cheap install deals</Link></li>
      <li><Link className="text-primary hover:underline" to="/replace-carpet-cost/">Replacement cost</Link></li>
      <li><Link className="text-primary hover:underline" to="/3-rooms-carpet-399/">3 rooms for $399</Link></li>
      <li><Link className="text-primary hover:underline" to="/faq/">FAQ</Link></li>
    </ul>
  </section>
);

const Prose = ({ children }: { children: React.ReactNode }) => (
  <div className="prose prose-lg max-w-none mt-6 space-y-4 text-foreground/90 leading-relaxed">
    {children}
  </div>
);

// ============================================================

export const CalculatorPage = () => {
  const r = getRoute("/calculator/");
  return (
    <SeoPageShell route={r}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Free 2026 carpet cost estimator with rooms, stairs and whole-house modes — instant results, no signup.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>How the carpet cost calculator works</h2>
        <p>Enter your room dimensions in feet, choose a quality tier (Budget $2-3/sq ft, Standard $3-5, Premium $5-9), pick professional or DIY installation, and get your installed total in seconds. We add 10% for waste and seams automatically.</p>
        <h2>What's included in the estimate</h2>
        <ul className="list-disc pl-6"><li>Carpet material cost (per sq ft × room size + 10% waste)</li><li>Padding cost ($0.30-$0.80/sq ft)</li><li>Professional installation ($0.50-$2.00/sq ft labor)</li><li>Optional stair carpeting ($20-$70 per step)</li></ul>
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const StairsPage = () => {
  const r = getRoute("/stairs/");
  const faq = [
    { q: "How much does it cost to carpet 13 stairs?", a: "Carpeting 13 stairs costs $260-$910 in 2026, averaging $20-$70 per step including labor and standard carpet. Premium wool or pattern matched runs $50-$100 per step." },
    { q: "Is a stair runner cheaper than full carpet?", a: "Yes — a stair runner uses about 30% less carpet, saving $100-$300 on a 13-step staircase, but adds $50-$150 in installation skill premium." },
    { q: "How much carpet do I need for 13 stairs?", a: "About 25-35 sq ft for a standard 36-inch wide staircase with 13 steps (each tread + riser ≈ 2 sq ft, plus 10% waste)." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Carpeting 13 stairs costs <strong>$260-$910</strong> installed in 2026 — that's $20-$70 per step with standard carpet, padding and labor.</p>
      <div className="mt-6"><StairCalculatorSection /></div>
      <Prose>
        <h2>2026 stair carpet cost breakdown</h2>
        <p>The cost to carpet 13 stairs depends on three things: <strong>carpet quality</strong>, <strong>installation type</strong> (full coverage vs runner), and <strong>stair shape</strong> (straight, L-shaped or pie/winder treads). Pie steps add $10-$25 per step in labor.</p>
        <h2>Cost per step (2026)</h2>
        <ul className="list-disc pl-6"><li>Budget carpet, straight stairs: $20-$30/step</li><li>Standard carpet, full wrap: $35-$55/step</li><li>Premium wool, pie/winder: $60-$100/step</li><li>Stair runner with rods: $40-$80/step</li></ul>
        <h2>How many sq ft is a 13-step staircase?</h2>
        <p>A standard 13-step staircase needs about 25-35 sq ft of carpet for full coverage and 18-22 sq ft for a runner.</p>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

const RoomPage = ({ slug, sqft, lo, hi, budgetLo, budgetHi, midLo, midHi, premLo, premHi }: { slug: string; sqft: number; lo: number; hi: number; budgetLo: number; budgetHi: number; midLo: number; midHi: number; premLo: number; premHi: number; }) => {
  const r = getRoute(slug);
  const faq = [
    { q: r.h1!, a: `A room this size (${sqft} sq ft) costs $${lo.toLocaleString()}-$${hi.toLocaleString()} to carpet installed in 2026, including padding, labor and standard waste.` },
    { q: "How much carpet do I need?", a: `${sqft} sq ft + 10% waste = about ${Math.ceil(sqft*1.1)} sq ft of carpet.` },
    { q: "Does that include installation?", a: "Yes — the price range includes carpet, padding, and professional installation labor (typically $0.50-$2.00/sq ft for labor)." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">A room this size ({sqft} sq ft) costs <strong>${lo.toLocaleString()}-${hi.toLocaleString()}</strong> to carpet installed in 2026.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Cost breakdown by quality tier</h2>
        <ul className="list-disc pl-6">
          <li><strong>Budget carpet ($2-3/sq ft):</strong> ${budgetLo.toLocaleString()}-${budgetHi.toLocaleString()} installed</li>
          <li><strong>Standard mid-range ($3-5/sq ft):</strong> ${midLo.toLocaleString()}-${midHi.toLocaleString()} installed</li>
          <li><strong>Premium ($5-9/sq ft):</strong> ${premLo.toLocaleString()}-${premHi.toLocaleString()} installed</li>
        </ul>
        <h2>What affects the price?</h2>
        <p>Carpet fiber (polyester is cheapest, nylon mid-range, wool premium), pile style (frieze, plush, berber), padding thickness (6-8 lb residential standard), and old carpet removal ($0.25-$0.50/sq ft) all change the final installed price.</p>
        <h2>Tips to save money</h2>
        <ul className="list-disc pl-6"><li>Check Lowe's & Home Depot for $99 / $159 install promotions</li><li>Buy carpet during Memorial Day, July 4th, Labor Day & Black Friday sales</li><li>Get 3+ quotes — local installers often beat big-box pricing 10-20%</li><li>Skip premium padding upgrades for low-traffic bedrooms</li></ul>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const Room10x12Page = () => <RoomPage slug="/10x12-room/" sqft={120} lo={420} hi={1080} budgetLo={420} budgetHi={600} midLo={600} midHi={840} premLo={840} premHi={1080} />;
export const Room12x12Page = () => <RoomPage slug="/12x12-room/" sqft={144} lo={500} hi={1300} budgetLo={500} budgetHi={720} midLo={720} midHi={1000} premLo={1000} premHi={1300} />;
export const Room15x15Page = () => <RoomPage slug="/15x15-room/" sqft={225} lo={790} hi={2030} budgetLo={790} budgetHi={1125} midLo={1125} midHi={1575} premLo={1575} premHi={2030} />;
export const Room20x20Page = () => <RoomPage slug="/20x20-room/" sqft={400} lo={1400} hi={3600} budgetLo={1400} budgetHi={2000} midLo={2000} midHi={2800} premLo={2800} premHi={3600} />;

export const LowesVsHomeDepotPage = () => {
  const r = getRoute("/lowes-vs-home-depot/");
  const faq = [
    { q: "Is Lowe's or Home Depot cheaper for carpet installation?", a: "Lowe's labor is $0.50-$2.00/sq ft; Home Depot is $0.60-$2.10/sq ft in 2026. Lowe's is generally 5-10% cheaper for labor, but Home Depot runs more $99 / $159 promotions." },
    { q: "Which has better carpet quality?", a: "Both carry STAINMASTER, Mohawk, Shaw and LifeProof. Home Depot exclusives like LifeProof tend to score higher in independent stain tests." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Side-by-side 2026 pricing for carpet installation labor, materials and promotions at Lowe's and Home Depot.</p>
      <div className="mt-6"><CarpetComparisonTool /></div>
      <Prose>
        <h2>2026 installation cost per square foot</h2>
        <ul className="list-disc pl-6"><li><strong>Lowe's:</strong> $0.50-$2.00/sq ft labor • Total installed $3.30-$8.55/sq ft</li><li><strong>Home Depot:</strong> $0.60-$2.10/sq ft labor • Total installed $3.50-$8.85/sq ft</li><li><strong>Costco:</strong> $0.45-$1.80/sq ft labor (Shaw exclusive) • Members only</li><li><strong>Local contractor:</strong> $0.40-$1.60/sq ft labor — often the cheapest</li></ul>
        <h2>Promotions to look for</h2>
        <p>Both retailers run "$99 whole-home install" deals 4-6 times per year (typically Spring + Black Friday). These cap install fees but require minimum carpet purchase.</p>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const LowesPage = () => {
  const r = getRoute("/lowes-carpet-installation/");
  const faq = [
    { q: "What is Lowe's carpet installation cost per square foot in 2026?", a: "Lowe's charges $0.50-$2.00/sq ft for labor. Total installed cost (carpet + pad + labor) is $3.30-$8.55/sq ft." },
    { q: "Does Lowe's offer free carpet installation?", a: "Lowe's runs $99 whole-home install promotions several times a year, but standard install starts at $159 base + per-room labor." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Lowe's charges <strong>$0.50-$2.00/sq ft</strong> for carpet installation labor in 2026.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Lowe's 2026 carpet installation pricing</h2>
        <ul className="list-disc pl-6"><li>Labor: $0.50-$2.00/sq ft</li><li>Standard pad: $0.30-$0.55/sq ft</li><li>Old carpet removal: $0.25-$0.50/sq ft</li><li>Furniture moving: typically free with whole-home install</li><li>Stairs: $5-$12 extra per step</li></ul>
        <h2>Lowe's $99 install promotion</h2>
        <p>Lowe's runs the "$99 install whole home" deal during Memorial Day, July 4th, Labor Day, and Black Friday. Caps base install at $99 with $699+ carpet purchase.</p>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const CostPerSqFtPage = () => {
  const r = getRoute("/installation-cost-per-sq-ft/");
  const faq = [
    { q: "What is the labor cost to install carpet per square foot?", a: "Carpet installation labor costs $0.50-$2.00 per sq ft in 2026. Big-box stores like Lowe's and Home Depot are at the higher end; independent installers $0.40-$1.20/sq ft." },
    { q: "What is the total installed carpet cost per sq ft?", a: "$3.50-$9.00 per sq ft installed including carpet, padding, and labor. Budget tier ~$3.50, standard $5-7, premium $7-9." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">2026 carpet installation labor: <strong>$0.50-$2.00/sq ft</strong>. Total installed: <strong>$3.50-$9.00/sq ft</strong>.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Per square foot cost components (2026)</h2>
        <ul className="list-disc pl-6"><li>Labor only: $0.50-$2.00/sq ft</li><li>Padding: $0.30-$0.80/sq ft</li><li>Budget carpet material: $1-$2.50/sq ft</li><li>Standard carpet material: $2.50-$4/sq ft</li><li>Premium carpet material: $4-$7/sq ft</li><li>Removal & disposal: $0.25-$0.50/sq ft</li></ul>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const CheapInstallPage = () => {
  const r = getRoute("/cheap-carpet-installation/");
  const faq = [
    { q: "Is $99 carpet installation real?", a: "Yes — Lowe's, Home Depot and Empire Today all run $99 whole-home install promotions during major holidays. Most require $499-$699+ in carpet purchase." },
    { q: "What's the cheapest place to buy carpet?", a: "Costco (Shaw exclusive, member-only), local outlet stores, and online retailers like CarpetExpress.com typically beat big-box by 10-25% per sq ft." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">How to find legitimate $99 carpet installation deals and the cheapest carpet brands in 2026.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Where to find $99 install promotions</h2>
        <ul className="list-disc pl-6"><li>Lowe's — Memorial Day, July 4th, Labor Day, Black Friday</li><li>Home Depot — Spring & Holiday Pro events</li><li>Empire Today — year-round but verify per-room pricing</li><li>Costco — member-only Shaw deals</li></ul>
        <h2>Cheapest carpet brands (2026)</h2>
        <p>Mohawk Smartstrand Silk (mid-range premium feel at $2.99-$4/sq ft), Lowe's STAINMASTER PetProtect ($1.99-$2.99 sale), Home Depot LifeProof basic line ($1.79-$2.49 sale).</p>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const ThreeRooms399Page = () => {
  const r = getRoute("/3-rooms-carpet-399/");
  const faq = [
    { q: "Is '3 rooms of carpet for $399' a real deal?", a: "Yes — but with caveats. The $399 typically covers builder-grade carpet for up to 300-360 sq ft total (3 average bedrooms), basic 6 lb pad, and includes installation. Stairs, premium pad, and rooms over the cap cost extra." },
    { q: "What's actually included in 3 rooms for $399?", a: "Builder-grade polyester carpet, 6 lb rebond pad, basic install, and removal of old carpet from those 3 rooms. NOT included: stairs, hallways, room over 120 sq ft each, premium upgrades, furniture moving on heavy items." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">The popular "3 rooms of carpet for $399" promo — what's included, what's extra, and what the real installed total looks like.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>What $399 actually buys you</h2>
        <ul className="list-disc pl-6"><li>Up to 360 sq ft of builder-grade polyester carpet</li><li>Basic 6 lb rebond pad</li><li>Standard install in 3 rooms (no stairs)</li><li>Old carpet removal from those rooms</li></ul>
        <h2>Common upgrade costs</h2>
        <ul className="list-disc pl-6"><li>Premium pad upgrade: +$80-$150</li><li>Stair add-on: +$20-$40 per step</li><li>Hallway / closet: +$50-$120 per area</li><li>Carpet upgrade to mid-range: +$300-$600</li></ul>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const ReplaceCarpetPage = () => {
  const r = getRoute("/replace-carpet-cost/");
  const faq = [
    { q: "How much does it cost to replace carpet?", a: "Replacing carpet costs $3.50-$11/sq ft installed in 2026, including old carpet removal ($0.25-$0.50/sq ft), disposal, new pad, new carpet, and labor." },
    { q: "How often should carpet be replaced?", a: "Most residential carpet lasts 7-12 years. High-traffic areas may need replacement every 5-7 years; bedrooms can last 12-15 years with care." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Carpet replacement costs <strong>$3.50-$11/sq ft</strong> in 2026 including removal, disposal and new install.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <Prose>
        <h2>Carpet replacement cost breakdown (2026)</h2>
        <ul className="list-disc pl-6"><li>Old carpet removal: $0.25-$0.50/sq ft</li><li>Haul-away / disposal fee: $50-$150</li><li>New pad: $0.30-$0.80/sq ft</li><li>New carpet: $1-$7/sq ft</li><li>Install labor: $0.50-$2.00/sq ft</li></ul>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const WholeHousePage = () => {
  const r = getRoute("/whole-house/");
  const faq = [
    { q: "How much to carpet a 1500 sq ft house?", a: "$5,250-$13,500 installed in 2026 (carpet + padding + labor)." },
    { q: "How much to carpet a 2000 sq ft house?", a: "$7,000-$18,000 installed in 2026 depending on tier and stair count." },
    { q: "How much to carpet a 1000 sq ft house?", a: "$3,500-$9,000 installed for 1,000 sq ft of standard carpet." },
  ];
  return (
    <SeoPageShell route={r} faq={faq}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Whole-house carpet installation costs in 2026 — by square footage, with calculator.</p>
      <div className="mt-6"><MultiRoomCalculator /></div>
      <Prose>
        <h2>Whole-house cost by size (2026)</h2>
        <table className="w-full border-collapse"><thead><tr className="border-b"><th className="text-left p-2">House size</th><th className="text-left p-2">Budget</th><th className="text-left p-2">Standard</th><th className="text-left p-2">Premium</th></tr></thead><tbody>
          <tr className="border-b"><td className="p-2">1,000 sq ft</td><td className="p-2">$3,500</td><td className="p-2">$5,500</td><td className="p-2">$9,000</td></tr>
          <tr className="border-b"><td className="p-2">1,500 sq ft</td><td className="p-2">$5,250</td><td className="p-2">$8,250</td><td className="p-2">$13,500</td></tr>
          <tr className="border-b"><td className="p-2">2,000 sq ft</td><td className="p-2">$7,000</td><td className="p-2">$11,000</td><td className="p-2">$18,000</td></tr>
          <tr className="border-b"><td className="p-2">2,500 sq ft</td><td className="p-2">$8,750</td><td className="p-2">$13,750</td><td className="p-2">$22,500</td></tr>
        </tbody></table>
        <h3>FAQ</h3>
        {faq.map(f => (<div key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
      </Prose>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const MultiRoomPage = () => {
  const r = getRoute("/multi-room/");
  return (
    <SeoPageShell route={r}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Add multiple rooms to get one combined installed carpet estimate.</p>
      <div className="mt-6"><MultiRoomCalculator /></div>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const RetailersPage = () => {
  const r = getRoute("/retailers/");
  return (
    <SeoPageShell route={r}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <p className="text-lg text-muted-foreground mt-2">Compare carpet retailers across price, install fees, financing, and warranty.</p>
      <div className="mt-6"><RetailerComparison /></div>
      <InternalLinks />
    </SeoPageShell>
  );
};

export const FaqPage = () => {
  const r = getRoute("/faq/");
  return (
    <SeoPageShell route={r}>
      <h1 className="text-3xl md:text-4xl font-bold">{r.h1}</h1>
      <FAQ />
      <InternalLinks />
    </SeoPageShell>
  );
};