import { CommercialCalculator } from "@/components/CommercialCalculator";
import { SeoPageShell } from "@/components/SeoPageShell";
import { computeEstimate as _est } from "@/lib/carpet-calc";
import { WorkedExample } from "@/components/WorkedExample";
import { FlagshipCalculator } from "@/components/FlagshipCalculator";
import { StairCalculatorSection } from "@/components/StairCalculatorSection";
import { MultiRoomCalculator } from "@/components/MultiRoomCalculator";
import { CarpetComparisonTool } from "@/components/CarpetComparisonTool";
import { retailerPerSqFt, tierRange } from "@/lib/figures";
import { FAQ } from "@/components/FAQ";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { AeoBlock } from "@/components/AeoBlock";
import { AuthoritySources, SOURCES } from "@/components/AuthoritySources";
import { ProseBlock, ResponsiveTable, Highlight, InstantAnswer, InternalLink, GeoNote } from "@/components/LongFormContent";
import { getRoute } from "@/lib/routes";
import { computeEstimate } from "@/lib/carpet-calc";

const HOWTO_CALCULATOR = {
  name: "How to estimate carpet installation cost",
  steps: [
    { name: "Measure your room", text: "Measure length × width in feet for each room. Round up to the nearest foot." },
    { name: "Add 10% waste", text: "Multiply total sq ft by 1.10 to cover seams, pattern matching and trimming." },
    { name: "Pick a quality tier", text: "Budget $3.25-$4.81/sq ft installed, Standard $4.81-$7.72, Premium $7.72-$13.26 — all-in including pad, labor and 10% waste." },
    { name: "Add stairs separately", text: "If applicable, add $20-$70 per stair step on top of the room total." },
    { name: "Add removal cost", text: "Old carpet removal adds $0.25-$0.50/sq ft plus $50-$150 disposal haul-away." },
  ],
};

// ============================================================
// /commercial-carpet-installation-cost/
// ============================================================
export const CommercialPage = () => {
  const r = getRoute("/commercial-carpet-installation-cost/");
  return (
    <SeoPageShell route={r} faq={r.aeo} webApp>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Estimate <Highlight>commercial carpet installation cost</Highlight> for offices, retail, churches, gyms and hospitality — glue-down broadloom or carpet tile.</p>
      <div className="mt-6"><CommercialCalculator /></div>
      <InstantAnswer>
        Commercial carpet installation costs <Highlight>$2.25-$6.23 per square foot installed</Highlight> in 2026 — carpet tile $2.85-$6.23, broadloom $2.25-$5.05, using our calculator's national-average assumptions.
      </InstantAnswer>
      <ProseBlock>
        <h2>Commercial vs residential carpet pricing</h2>
        <ResponsiveTable>
          <thead><tr><th>Type</th><th>Installed $/sq ft</th><th>Typical use</th></tr></thead>
          <tbody>
            <tr><td>Carpet tile</td><td>$2.85-$6.23</td><td>Open-plan offices, gyms, areas that change layout</td></tr>
            <tr><td>Broadloom (glue-down)</td><td>$2.25-$5.05</td><td>Retail, churches, schools, large continuous floors</td></tr>
          </tbody>
        </ResponsiveTable>
        <p>Need residential pricing instead? Use our <InternalLink to="/">carpet installation cost calculator</InternalLink> or the <InternalLink to="/stair-carpet-calculator/">stair carpet calculator</InternalLink>. </p>

        <h2>Carpet tile installation cost</h2>
        <p><Highlight>Carpet tile installation cost</Highlight> is $2.85-$6.23 per sq ft installed: tiles $2.00-$4.50 per sq ft (with about 5% overage) plus $0.75-$1.50 per sq ft for adhesive and labor. Tiles waste less (about 5% vs 10% for broadloom) and single tiles can be swapped when damaged.</p>
        <ResponsiveTable>
          <thead><tr><th>Type</th><th>Material $/sq ft</th><th>Labor $/sq ft</th><th>Installed $/sq ft</th><th>5,000 sq ft office</th></tr></thead>
          <tbody>
            <tr><td>Carpet tile</td><td>$2.00-$4.50</td><td>$0.75-$1.50</td><td>$2.85-$6.23</td><td>$14,250-$31,125</td></tr>
            <tr><td>Broadloom</td><td>$1.50-$3.50</td><td>$0.60-$1.20</td><td>$2.25-$5.05</td><td>$11,250-$25,250</td></tr>
          </tbody>
        </ResponsiveTable>
      </ProseBlock>
      <ProseBlock>
        <h2>Carpet tile vs broadloom for commercial spaces</h2>
        <ResponsiveTable>
          <thead><tr><th>Factor</th><th>Carpet tile</th><th>Broadloom</th></tr></thead>
          <tbody>
            <tr><td>Replacing worn or stained areas</td><td>Swap individual tiles</td><td>Patch or replace whole sections</td></tr>
            <tr><td>Under-floor access (cabling, floor boxes)</td><td>Lift tiles and re-lay</td><td>Cut and re-seam</td></tr>
            <tr><td>Appearance</td><td>Visible grid unless a random pattern is used</td><td>Seamless look in large open areas</td></tr>
            <tr><td>Up-front cost</td><td>Higher material cost per sq ft</td><td>Lower material cost per sq ft</td></tr>
            <tr><td>Best fit</td><td>Open-plan offices, schools, retail with change-outs</td><td>Corridors, ballrooms, churches, long uninterrupted runs</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Glue-down vs double-stick installation</h2>
        <p>Glue-down fixes the carpet directly to the slab with adhesive and is the most common method for commercial broadloom. Double-stick installs a pad glued to the floor and the carpet glued to the pad, which adds cushion but costs more. Carpet tile is usually installed with a releasable adhesive or peel-and-stick backing so tiles can be lifted later. Ask the installer which method the carpet manufacturer's warranty requires.</p>

        <h2>Preparing a commercial subfloor</h2>
        <p>Concrete slabs are tested for moisture before adhesive is applied, because high moisture can make the glue fail and the carpet release. Cracks, holes and uneven areas are patched and leveled, and old adhesive from previous flooring is removed. These preparation steps can add noticeably to a quote, so ask whether the price includes moisture testing and slab repair.</p>

        <h2>Planning the job without shutting down</h2>
        <ul>
          <li>Install in phases (one department or floor at a time) so staff can keep working.</li>
          <li>Use after-hours or weekend crews where you cannot close the space; this carries the premium noted in the FAQ below.</li>
          <li>Allow adhesive to cure before furniture goes back, usually 12-24 hours.</li>
          <li>Order a small extra quantity of carpet tile from the same dye lot so future repairs match.</li>
        </ul>

        <h2>Questions to ask a commercial installer</h2>
        <ol>
          <li>Is the price per square foot or per square yard, and does it include adhesive and subfloor preparation?</li>
          <li>Who moves furniture and equipment, and what is charged for it?</li>
          <li>Can the work be done after hours, and what is the premium?</li>
          <li>What warranty applies to the carpet and to the installation?</li>
        </ol>
        <p>For homes rather than businesses use the <InternalLink to="/">main carpet cost calculator</InternalLink>.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /carpet-vs-hardwood-flooring-cost/
// ============================================================
export const CarpetVsHardwoodPage = () => {
  const r = getRoute("/carpet-vs-hardwood-flooring-cost/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Side-by-side <Highlight>carpet vs hardwood flooring cost</Highlight> — up-front price, lifespan, resale value, and where each flooring wins in a US home.</p>
      <div className="mt-6"><FlagshipCalculator preset="compare" /></div>
      <WorkedExample scenario="compare" />
      <InstantAnswer>
        Carpet costs <Highlight>$3.25-$13.26/sq ft installed</Highlight>; hardwood costs <Highlight>$8-$25/sq ft installed</Highlight>. Carpet is usually far cheaper up front, but hardwood lasts several times longer and can be refinished instead of replaced.
      </InstantAnswer>
      <ProseBlock>
        <h2>Cost comparison at a glance</h2>
        <ResponsiveTable>
          <thead><tr><th>Factor</th><th>Carpet</th><th>Hardwood</th></tr></thead>
          <tbody>
            <tr><td>Installed cost</td><td>$3.25-$13.26/sq ft</td><td>$8-$25/sq ft</td></tr>
            <tr><td>Lifespan</td><td>Replaced when worn</td><td>Can be refinished</td></tr>
            <tr><td>Buyer preference in living areas</td><td>Often lower</td><td>Often higher</td></tr>
            <tr><td>Best for</td><td>Bedrooms, basements, stairs</td><td>Living, dining, entry</td></tr>
          </tbody>
        </ResponsiveTable>
        <p>See our <InternalLink to="/carpet-installation-cost-per-square-foot/">carpet cost per square foot guide</InternalLink> for detailed carpet pricing or the <InternalLink to="/cost-to-carpet-a-whole-house/">whole-house carpet cost calculator</InternalLink> to compare a full-home swap.</p>
      </ProseBlock>
      <ProseBlock>
        <h2>Carpet vs hardwood cost for common room sizes</h2>
        <p>Carpet totals come from the calculator (standard nylon, Midwest labor rates). Hardwood uses the $8-$25 per square foot installed range quoted above, which covers engineered and solid planks and varies widely with species, width and finish.</p>
        <ResponsiveTable>
          <thead><tr><th>Floor area</th><th>Carpet, standard (installed)</th><th>Hardwood (installed)</th></tr></thead>
          <tbody>
            {[120, 200, 400, 1000].map((sq) => {
              const e = computeEstimate({ baseSqFt: sq });
              return <tr key={sq}><td>{sq} sq ft</td><td>{money(e.grandLow)}-{money(e.grandHigh)}</td><td>{money(sq * 8)}-{money(sq * 25)}</td></tr>;
            })}
          </tbody>
        </ResponsiveTable>

        <h2>What is included in each price</h2>
        <p>Carpet pricing bundles the carpet, pad and labor, and the calculator adds old-carpet removal and stairs on request. Hardwood pricing depends on whether the planks are prefinished or site-finished: site-finished floors add sanding and coating, and both types may need subfloor flattening or an underlayment. A quote that looks cheap per square foot can leave these items out, so ask for the line items.</p>

        <h2>Where carpet makes more sense</h2>
        <ul>
          <li><Highlight>Bedrooms:</Highlight> warmth and softness underfoot, and a quieter room.</li>
          <li><Highlight>Stairs:</Highlight> carpet adds grip and absorbs footfall noise; see the <InternalLink to="/stair-carpet-calculator/">stair carpet calculator</InternalLink> for per-step pricing.</li>
          <li><Highlight>Basements and below-grade rooms:</Highlight> solid hardwood is generally not recommended over concrete or in damp spaces, while carpet with a moisture-barrier pad is a common choice.</li>
          <li><Highlight>Tight budgets:</Highlight> the up-front difference is large, especially across a whole house.</li>
        </ul>

        <h2>Where hardwood makes more sense</h2>
        <ul>
          <li><Highlight>Entries, kitchens-adjacent living areas and hallways:</Highlight> hard surfaces are easier to wipe clean after spills and mud.</li>
          <li><Highlight>Long-term cost:</Highlight> wood can be sanded and refinished instead of replaced, so the cost per year of use can be lower even though the price is higher on day one.</li>
          <li><Highlight>Resale:</Highlight> many buyers prefer hard flooring in main living areas, though preferences differ by region and price range.</li>
        </ul>

        <h2>The mixed approach</h2>
        <p>A common compromise is hard flooring in the living areas and carpet in bedrooms and stairs. Price each area separately: use the <InternalLink to="/multi-room-carpet-calculator/">multi-room calculator</InternalLink> for the carpeted rooms and a hardwood quote for the rest, rather than comparing one whole-house number.</p>

        <h2>Questions to settle before you decide</h2>
        <ol>
          <li>Which rooms get the heaviest foot traffic, and do pets or small children use them?</li>
          <li>Is the subfloor wood or concrete, and is it ever damp?</li>
          <li>How long will you stay in the home?</li>
          <li>Would you rather replace the floor on a schedule or maintain and refinish it?</li>
        </ol>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /carpet-padding-cost-guide/
// ============================================================
export const PaddingPage = () => {
  const r = getRoute("/carpet-padding-cost-guide/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Full 2026 <Highlight>carpet padding cost guide</Highlight> — rebond vs memory foam pricing by density, thickness, and warranty spec.</p>
      <div className="mt-6"><FlagshipCalculator preset="padding" /></div>
      <WorkedExample scenario="padding" />
      <InstantAnswer>
        Carpet padding costs <Highlight>$0.30-$1.20 per square foot</Highlight> in 2026. Standard 6-8 lb rebond is $0.30-$0.80; memory foam and moisture-barrier pads run $0.80-$1.20. Most warranties require a 6 lb minimum density, and stairs need 7-8 lb.
      </InstantAnswer>
      <ProseBlock>
        <h2>Padding price by density and type</h2>
        <ResponsiveTable>
          <thead><tr><th>Type</th><th>Density</th><th>$/sq ft</th><th>Best for</th></tr></thead>
          <tbody>
            <tr><td>Standard rebond</td><td>6 lb</td><td>$0.30-$0.50</td><td>Bedrooms, low traffic</td></tr>
            <tr><td>Premium rebond</td><td>8 lb</td><td>$0.50-$0.80</td><td>Stairs, family rooms</td></tr>
            <tr><td>Memory foam</td><td>4-5 lb</td><td>$0.80-$1.20</td><td>Master suite, offices</td></tr>
            <tr><td>Moisture-barrier</td><td>8 lb</td><td>$0.80-$1.20</td><td>Basements, pets</td></tr>
          </tbody>
        </ResponsiveTable>
        <p>Padding is baked into every quote in the <InternalLink to="/">carpet installation cost calculator</InternalLink>. If you're re-carpeting stairs, check the <InternalLink to="/stair-carpet-calculator/">stair carpet calculator</InternalLink> which auto-selects 8 lb stair-rated pad.</p>
      </ProseBlock>
      <ProseBlock>
        <h2>What carpet padding does</h2>
        <p>Padding sits between the subfloor and the carpet. It cushions footsteps, absorbs impact so the carpet backing and fibers wear more slowly, adds some insulation and sound absorption, and keeps the carpet from shifting. Most carpet warranties are conditional on using a pad that meets the manufacturer's specification, so the pad is part of the product, not an optional extra.</p>

        <h2>Types of carpet padding and when to use each</h2>
        <ul>
          <li><Highlight>Rebond foam</Highlight> is made from recycled foam scraps bonded together. It is the most common residential pad and is offered in several densities, so it suits most bedrooms, living rooms and stairs when the density is right.</li>
          <li><Highlight>Memory foam and prime urethane</Highlight> are softer and cost more. They feel plush underfoot in bedrooms and offices, but very soft pad is a poor match for loop-pile carpets and high-traffic areas.</li>
          <li><Highlight>Fiber cushion</Highlight> is firm and dense, and is sometimes specified for berber and other loop styles that need a stable base.</li>
          <li><Highlight>Moisture-barrier pad</Highlight> has a film attached to the top or bottom surface. It is commonly used over concrete slabs, in basements and where pet accidents are a concern, because liquid is slower to soak into the pad and subfloor.</li>
        </ul>

        <h2>Density and thickness: why thicker is not better</h2>
        <p>Density is the weight of a cubic foot of pad in pounds, and it is the number that predicts how long the pad keeps its cushioning. Thickness is measured in inches. Most carpet manufacturers set a minimum density of about 6 lb and a maximum thickness of roughly 7/16 inch, with a thinner limit (often 3/8 inch) for berber and other loop styles. A pad that is too thick or too soft lets the carpet flex and stretch, which leads to wrinkles, seam failure and premature wear. Always read the warranty section of the carpet's spec sheet before you choose a pad.</p>

        <h2>Padding cost by room size</h2>
        <p>Padding is priced on floor area, with no waste factor added in the calculator. These totals multiply the floor area by the price ranges in the table above.</p>
        <ResponsiveTable>
          <thead><tr><th>Floor area</th><th>Standard rebond ($0.30-$0.50)</th><th>Premium rebond ($0.50-$0.80)</th><th>Memory foam / moisture barrier ($0.80-$1.20)</th></tr></thead>
          <tbody>
            {[120, 180, 300, 600, 1000].map((sq) => (
              <tr key={sq}><td>{sq} sq ft</td><td>{money(sq * 0.3)}-{money(sq * 0.5)}</td><td>{money(sq * 0.5)}-{money(sq * 0.8)}</td><td>{money(sq * 0.8)}-{money(sq * 1.2)}</td></tr>
            ))}
          </tbody>
        </ResponsiveTable>

        <h2>Special situations</h2>
        <ul>
          <li><Highlight>Stairs:</Highlight> use a firmer, denser pad (the stair calculator assumes 7-8 lb), because treads take concentrated impact.</li>
          <li><Highlight>Concrete slabs and basements:</Highlight> choose a moisture-barrier pad or add a separate vapor barrier, and confirm the manufacturer allows it.</li>
          <li><Highlight>Radiant floor heating:</Highlight> thick foam insulates the floor, so check the pad's thermal rating and the heating system's limits before you buy.</li>
          <li><Highlight>Pets:</Highlight> a moisture-barrier pad is easier to protect from accidents, though it will not stop odor from reaching the carpet backing.</li>
        </ul>

        <h2>Should you replace the old pad?</h2>
        <p>Yes in almost every re-carpeting job. Old pad compresses, absorbs odors and stains, and may no longer meet the warranty requirements of the new carpet. Pad is a small share of the total bill, so reusing it rarely saves much. Compare the cost with the <InternalLink to="/carpet-installation-cost-per-square-foot/">full per-square-foot installed price</InternalLink> and the <InternalLink to="/how-we-calculate/">rate bands we use</InternalLink>.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /carpet-installation-cost-calculator/
// ============================================================
export const CalculatorPage = () => {
  const r = getRoute("/carpet-installation-cost-calculator/");
  return (
    <SeoPageShell route={r} faq={r.aeo} howTo={HOWTO_CALCULATOR} webApp>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Free 2026 <Highlight>carpet installation cost calculator</Highlight> — instant estimates for rooms, stairs and whole homes. No signup, US national + regional pricing.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <WorkedExample scenario="standard" />
      <InstantAnswer>
        Carpet installation costs <Highlight>$3.25-$13.26 per square foot installed</Highlight> in 2026 across the United States, including carpet, padding and pro labor. A 12×12 room costs $692-$1,112; a 1,500 sq ft home costs $5,250-$13,500 installed.
      </InstantAnswer>
      <ProseBlock>
        <h2>2026 carpet installation cost — at a glance</h2>
        <ResponsiveTable>
          <thead><tr><th>Room size</th><th>Budget</th><th>Standard</th><th>Premium</th></tr></thead>
          <tbody>
            <tr><td>10×12 (120 sq ft)</td><td>$389-$577</td><td>$577-$927</td><td>$927-$1,591</td></tr>
            <tr><td>12×12 (144 sq ft)</td><td>$467-$692</td><td>$692-$1,112</td><td>$1,112-$1,909</td></tr>
            <tr><td>15×15 (225 sq ft)</td><td>$730-$1,082</td><td>$1,082-$1,737</td><td>$1,737-$2,982</td></tr>
            <tr><td>20×20 (400 sq ft)</td><td>$1,298-$1,923</td><td>$1,923-$3,089</td><td>$3,089-$5,302</td></tr>
            <tr><td>Whole house 1,500 sq ft</td><td>$4,868-$7,211</td><td>$7,211-$11,583</td><td>$11,583-$19,883</td></tr>
            <tr><td>13 stairs</td><td colSpan={3}>$260-$910 ($20-$70 per step; priced per step, not by tier)</td></tr>
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>What's included in the carpet cost calculator</h2>
        <p>Every estimate from our <Highlight>free carpet installation calculator</Highlight> includes four line items. We base 2026 pricing on data from Lowe's, Home Depot, Costco, Empire Today, and a panel of 40+ independent installers across the US.</p>
        <ul>
          <li><Highlight>Carpet material</Highlight> — $1.00-$7.00 per square foot, depending on fiber and face weight.</li>
          <li><Highlight>Padding</Highlight> — $0.30-$0.80/sq ft for 6-8 lb residential rebond pad.</li>
          <li><Highlight>Professional installation labor</Highlight> — $0.50-$2.00/sq ft from big-box retailers.</li>
          <li><Highlight>Waste factor</Highlight> — automatic 10% added to your sq ft for seams and trimming.</li>
          <li>Optional: <Highlight>old carpet removal</Highlight> $0.25-$0.50/sq ft, stair carpeting $20-$70 per step.</li>
        </ul>

        <h2>How carpet pricing works in 2026</h2>
        <p>The price you pay per square foot installed depends on three big drivers: fiber type, padding density, and your local labor market. Polyester is the cheapest fiber; wool is the most expensive. Higher face weight (oz per sq yard) lasts longer but costs more.</p>
        <p>Use our <InternalLink to="/carpet-installation-cost-per-square-foot/">cost per square foot guide</InternalLink> to see the full 2026 US regional breakdown, or jump to our <InternalLink to="/lowes-vs-home-depot-carpet-installation/">Lowe's vs Home Depot comparison</InternalLink> if you're shopping the big-box stores.</p>

        <h3>Carpet fiber pricing tiers</h3>
        <ResponsiveTable>
          <thead><tr><th>Fiber</th><th>$/sq ft material</th><th>Lifespan</th><th>Best for</th></tr></thead>
          <tbody>
            <tr><td>Polyester (PET)</td><td>$1.00-$2.50</td><td>5-7 years</td><td>Bedrooms, low-traffic</td></tr>
            <tr><td>Nylon</td><td>$2.50-$5.00</td><td>10-15 years</td><td>Stairs, family rooms</td></tr>
            <tr><td>Triexta (SmartStrand)</td><td>$3.00-$5.50</td><td>12-15 years</td><td>Pets, kids, stain-prone</td></tr>
            <tr><td>Wool</td><td>$5.00-$15.00</td><td>15-25 years</td><td>Master bedrooms, luxury</td></tr>
            <tr><td>Olefin (polypropylene)</td><td>$0.75-$2.00</td><td>3-5 years</td><td>Basements, rentals</td></tr>
          </tbody>
        </ResponsiveTable>

        <h3>Padding density and price</h3>
        <p>Padding density (lbs per cubic foot) and thickness directly affect carpet warranty and comfort. Most carpet warranties <Highlight>require a 6 lb minimum density</Highlight>, with 8 lb recommended for stairs and high-traffic zones.</p>
        <ul>
          <li>6 lb rebond pad — $0.30-$0.45/sq ft, standard for bedrooms</li>
          <li>8 lb rebond pad — $0.45-$0.65/sq ft, recommended for stairs/family rooms</li>
          <li>Memory foam pad — $0.70-$1.20/sq ft, premium upgrade</li>
          <li>Moisture barrier pad — add $0.20-$0.40/sq ft, for basements & pets</li>
        </ul>

        <h2>2026 carpet cost by US region</h2>
        <p>Labor rates drive most regional pricing variation. Coastal metros (CA, NY, MA, HI) cost the most; Texas, the Midwest and most of the South cost the least.</p>
        <ResponsiveTable>
          <thead><tr><th>Region</th><th>Labor $/sq ft</th><th>All-in installed</th></tr></thead>
          <tbody>
            <tr><td>Northeast (NY, MA, NJ, CT)</td><td>$0.63-$2.50</td><td>$3.44-$14.03</td></tr>
            <tr><td>West Coast (CA, WA, OR)</td><td>$0.60-$2.40</td><td>$3.41-$13.92</td></tr>
            <tr><td>Midwest (OH, IL, MI, IN)</td><td>$0.45-$1.80</td><td>$3.25-$13.26</td></tr>
            <tr><td>Southeast (TX, FL, GA, NC)</td><td>$0.50-$2.00</td><td>$3.30-$13.48</td></tr>
            <tr><td>Mountain West (CO, AZ, UT, NV)</td><td>$0.55-$2.20</td><td>$3.36-$13.70</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>How to save money on carpet installation</h2>
        <ol>
          <li>Watch retailer weekly ads: install promotions come and go and the terms change, so compare the promo price with a standard quote.</li>
          <li>Get <Highlight>3+ quotes</Highlight>: bundle a big-box quote with two independent installers. Locals often beat retail by 10-20%.</li>
          <li>Bundle multiple rooms in one job — saves $75-$150 in trip fees per visit.</li>
          <li>Skip premium padding upgrades in low-traffic bedrooms — standard 6 lb pad lasts the carpet's full lifetime there.</li>
          <li>Move your own furniture: most retailers charge $25-$75 per room for that service.</li>
        </ol>

        <h2>Step-by-step: how to use this calculator</h2>
        <ol>
          <li>Measure your room in feet (length × width).</li>
          <li>Enter the dimensions and pick a quality tier (Budget / Standard / Premium).</li>
          <li>Toggle professional or DIY install.</li>
          <li>Add stair steps if applicable.</li>
          <li>Get your itemized estimate — carpet, pad, labor, and total installed.</li>
        </ol>

        <h2>Related tools</h2>
        <p>Use the <InternalLink to="/stair-carpet-calculator/">stair carpet calculator</InternalLink> for staircases, the <InternalLink to="/multi-room-carpet-calculator/">multi-room calculator</InternalLink> for whole-home projects, or the <InternalLink to="/">replacement cost calculator</InternalLink> if you're swapping old carpet.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={[...SOURCES.general, ...SOURCES.retailer]} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /stair-carpet-calculator/
// ============================================================
/** Carpet to order for n straight 36" stairs: riser 7.5" + tread 10" + 1.5" nosing wrap, plus 10% waste (same maths as StairCalculatorSection). */
const stairSqFt = (n: number, coverage = 1) => Math.round(3 * (19 / 12) * n * coverage * 1.1);

export const StairsPage = () => {
  const r = getRoute("/stair-carpet-calculator/");
  return (
    <SeoPageShell route={r} faq={r.aeo} howTo={{ name: "How to estimate stair carpet cost", steps: [
      { name: "Count steps", text: "Count tread + riser pairs. Standard US staircases have 13-16 steps." },
      { name: "Measure tread width", text: "Most US stairs are 36 inches wide. Custom or wider stairs need pro measurement." },
      { name: "Choose runner or full coverage", text: "Runners cost 30% less in material but more in install skill." },
      { name: "Pick a per-step price tier", text: "Budget $20-$30, Standard $35-$55, Premium $60-$100, Runner $40-$80 per step." },
    ]}}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Free <Highlight>stair carpet calculator</Highlight> — instant 2026 estimates for 13-step staircases, runners, pie/winder treads and pro install.</p>
      <InstantAnswer>
        Carpeting <Highlight>13 stairs costs $260-$910 installed</Highlight> in 2026 — that's <Highlight>$20-$70 per step</Highlight> with standard carpet, 8 lb pad and labor. Pie/winder treads add $10-$25 per step.
      </InstantAnswer>
      <ProseBlock>
        <h2>Cost to carpet 12 to 16 stairs</h2>
        <ResponsiveTable>
          <thead><tr><th>Stairs</th><th>Installed cost</th><th>Carpet to order, full width</th><th>Carpet to order, runner</th></tr></thead>
          <tbody>
            {[12, 13, 14, 15, 16].map(n => (
              <tr key={n}><td>{n} stairs</td><td>${(n * 20).toLocaleString("en-US")}-${(n * 70).toLocaleString("en-US")}</td><td>about {stairSqFt(n)} sq ft</td><td>about {stairSqFt(n, 0.65)} sq ft</td></tr>
            ))}
          </tbody>
        </ResponsiveTable>
        <p>Straight stairs, 36 inches wide, with a 7.5 inch riser and 10 inch tread. Order amounts include 10% for waste. Your own measurements go in the calculator below.</p>
      </ProseBlock>
      <div className="mt-6"><StairCalculatorSection /></div>
      <WorkedExample scenario="stairs" />
      <ProseBlock>
        <h2>2026 stair carpet cost per step</h2>
        <ResponsiveTable>
          <thead><tr><th>Stair type</th><th>Per step</th><th>13 stairs total</th></tr></thead>
          <tbody>
            <tr><td>Budget carpet, straight stairs</td><td>$20-$30</td><td>$260-$390</td></tr>
            <tr><td>Standard nylon, full wrap</td><td>$35-$55</td><td>$455-$715</td></tr>
            <tr><td>Premium wool, pie/winder</td><td>$60-$100</td><td>$780-$1,300</td></tr>
            <tr><td>Stair runner with rods</td><td>$40-$80</td><td>$520-$1,040</td></tr>
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>How much carpet do I need for 13 stairs?</h2>
        <p>A standard 13-step staircase needs <Highlight>about 62 sq ft of carpet</Highlight> for full coverage, so order about 68 sq ft (7.5 square yards) with 10% waste. A runner covering 65% of the width needs about 44 sq ft. Each 36 inch wide step uses about 4.75 sq ft: 7.5 inches of riser, 10 inches of tread and 1.5 inches to wrap the nosing.</p>
        <ul>
          <li>Wider stairs: at 42 inches, each step uses about 5.5 sq ft</li>
          <li>Pie/winder steps need larger pieces, so measure the widest point of each tread</li>
          <li>Patterned carpet needs extra to line the pattern up from step to step</li>
        </ul>

        <h2>Best carpet for stairs in 2026</h2>
        <p>Stairs see 3-5× more wear per sq ft than the average room. The right fiber and pile style make the difference between a 5-year and a 15-year staircase.</p>
        <ul>
          <li><Highlight>Solution-dyed nylon</Highlight> (28-40 oz face weight) — best overall durability and stain resistance</li>
          <li><Highlight>Low-profile cut pile or tight loop</Highlight> — hides wear patterns and matting</li>
          <li><Highlight>Wool or wool blends</Highlight> — premium look, 15-20 year lifespan, costs 2-3× more</li>
          <li>Avoid: frieze, shag, high-pile berber — all show wear fast on edges</li>
        </ul>

        <h2>Stair runner vs full carpet — cost comparison</h2>
        <p>A <Highlight>stair runner</Highlight> uses about 30% less carpet, saving $100-$300 in material on a 13-step staircase. But install skill required is higher, adding $50-$150 in labor for clean exposed edges and brass or wood rods.</p>
        <ResponsiveTable>
          <thead><tr><th>Option</th><th>Carpet cost</th><th>Install cost</th><th>Total (13 stairs)</th></tr></thead>
          <tbody>
            <tr><td>Full coverage standard</td><td>$120-$280</td><td>$335-$435</td><td>$455-$715</td></tr>
            <tr><td>Runner 27" wide</td><td>$80-$180</td><td>$440-$860</td><td>$520-$1,040</td></tr>
            <tr><td>Premium wool full wrap</td><td>$300-$700</td><td>$480-$600</td><td>$780-$1,300</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Pie and winder steps — extra cost</h2>
        <p>Pie steps (also called <Highlight>winder treads</Highlight>) are wedge-shaped stairs found in curved staircases. They take 2-3× longer to install correctly and add $10-$25 per pie step on top of base pricing.</p>

        <h2>Do carpeted stairs need a special pad?</h2>
        <p>Yes. Use a high-density <Highlight>7-8 lb stair-rated rebond pad</Highlight>. Standard 6 lb residential pad compresses too quickly under concentrated foot pressure and voids most install warranties on stairs.</p>

        <h2>How long does it take to carpet 13 stairs?</h2>
        <p>A pro installer takes <Highlight>2-4 hours for 13 straight stairs</Highlight>; 4-6 hours if pie/winder steps are involved. DIY install typically takes a full weekend and requires a stair tool, knee kicker, and seaming tape.</p>

        <h2>Should I match my stair carpet to upstairs rooms?</h2>
        <p>Most installers recommend using the <Highlight>same carpet across stairs and the adjacent upstairs landing/hallway</Highlight> for visual flow. Order 10-15% extra over your room calc to account for the stair waste, and confirm same dye lot across the order.</p>

        <h2>Related calculators</h2>
        <p>Pair this with the <InternalLink to="/multi-room-carpet-calculator/">multi-room calculator</InternalLink> for upstairs bedrooms, or check the <InternalLink to="/lowes-vs-home-depot-carpet-installation/">Lowe's vs Home Depot stair pricing</InternalLink> for big-box quotes.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.stairs} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// Room pages — shared template
// ============================================================
// ============================================================
// /carpet-cost-by-room-size/  (replaces four near-identical per-size pages)
// ============================================================
interface RoomSize { w: number; l: number; label: string; body: (c: RoomCalc) => React.ReactNode }
interface RoomCalc {
  sqft: number; order: number; yards: number; hours: string;
  budget: [number, number]; standard: [number, number]; premium: [number, number];
  rollOrder: number; drops: number;
}

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const range = ([a, b]: [number, number]) => `${money(a)}-${money(b)}`;

// Lay a 12 ft wide roll across either dimension and take the cheaper layout.
const ROLL_WIDTH = 12;
const rollLayout = (w: number, l: number) => {
  const options = [[w, l], [l, w]].map(([across, length]) => {
    const drops = Math.ceil(across / ROLL_WIDTH);
    return { drops, ordered: drops * ROLL_WIDTH * length };
  });
  return options.reduce((best, o) => (o.ordered < best.ordered ? o : best));
};

const calcRoom = (w: number, l: number): RoomCalc => {
  const sqft = w * l;
  const tier = (quality: "budget" | "standard" | "premium"): [number, number] => {
    const e = computeEstimate({ baseSqFt: sqft, quality });
    return [e.grandLow, e.grandHigh];
  };
  const base = computeEstimate({ baseSqFt: sqft });
  const layout = rollLayout(w, l);
  return {
    sqft,
    order: Math.ceil(base.adjSqFt),
    yards: base.adjSqFt / 9,
    hours: sqft < 200 ? "1-2 hours" : sqft < 300 ? "2-3 hours" : "4-6 hours",
    budget: tier("budget"), standard: tier("standard"), premium: tier("premium"),
    rollOrder: layout.ordered, drops: layout.drops,
  };
};

const ROOM_SIZES: RoomSize[] = [
  { w: 8, l: 10, label: "8×10", body: (c) => (
    <p>An 8×10 room ({c.sqft} sq ft) is a nursery, box room, small office or a large walk-in closet. The carpet is a small part of the bill here: many installers apply a minimum charge, so small rooms cost more per square foot than large ones. A 12 ft roll covers the room in one piece with no seam. Pad is {c.sqft} sq ft, and old carpet removal adds about {money(c.sqft * 0.25)}-{money(c.sqft * 0.5)}. If you are carpeting several small rooms, bundle them into one visit.</p>
  ) },
  { w: 10, l: 10, label: "10×10", body: (c) => (
    <p>A 10×10 room ({c.sqft} sq ft) is a typical secondary bedroom or home office. It is cut from a single length of 12 ft roll, and the leftover strip is often reused in a closet or doorway. Order about {c.order} sq ft ({c.yards.toFixed(1)} sq yd) using the 10% allowance, buy {c.sqft} sq ft of pad, and expect {c.hours} on site for a two-person crew.</p>
  ) },
  { w: 10, l: 12, label: "10×12", body: (c) => (
    <p>A 10×12 room ({c.sqft} sq ft) is the classic bedroom size. Turn the 12 ft roll width across the 12 ft wall and you need a single 10 ft length with no seam, which is why this size prices so cleanly. Tack strip runs about {Math.ceil((10 + 12) * 2)} linear feet around the perimeter. Installers usually allow a little extra for walls that are out of square, which is what the 10% waste factor in the calculator covers.</p>
  ) },
  { w: 12, l: 12, label: "12×12", body: (c) => (
    <p>A 12×12 room ({c.sqft} sq ft) is the most common size retailers quote. It is exactly as wide as a standard roll, so there is no seam but also no slack: if a wall is slightly out of square, the installer has little room to trim. That is why a 12×12 is normally ordered with the full 10% allowance ({c.order} sq ft, {c.yards.toFixed(1)} sq yd) rather than the bare {c.sqft} sq ft.</p>
  ) },
  { w: 12, l: 15, label: "12×15", body: (c) => (
    <p>A 12×15 room ({c.sqft} sq ft) is a living room or primary bedroom, and it is the sample room used in the worked examples across this site. The 12 ft roll width runs across the short wall and the 15 ft length runs along the room, so it is one piece with no seam. Plan on {c.hours} for installation and {c.sqft} sq ft of pad.</p>
  ) },
  { w: 15, l: 15, label: "15×15", body: (c) => (
    <p>A 15×15 room ({c.sqft} sq ft) is wider than a 12 ft roll in both directions, so it needs two pieces and one seam. On a 12 ft roll the layout is a 12 ft piece plus a 3 ft strip, each 15 ft long, which means ordering about {c.rollOrder} sq ft unless the 9 ft wide remnant is used elsewhere. Some styles are sold on 15 ft rolls, which can remove the seam, so ask which widths your carpet comes in before you compare prices.</p>
  ) },
  { w: 16, l: 20, label: "16×20", body: (c) => (
    <p>A 16×20 room ({c.sqft} sq ft) is a large family room or finished basement. Laying two drops of 16 ft across the 20 ft width uses about {c.rollOrder} sq ft of a 12 ft roll, with the seam running the 16 ft length. Ask the installer where the seam will fall: it should sit away from the main walking path and, where possible, run toward the main window rather than across the light.</p>
  ) },
  { w: 20, l: 20, label: "20×20", body: (c) => (
    <p>A 20×20 room ({c.sqft} sq ft) is roughly the size of a two-car garage. On a 12 ft roll it takes two 20 ft drops (12 ft plus 8 ft), about {c.rollOrder} sq ft ordered, with one long seam down the room. Allow {c.hours} for installation, and see whether the 4 ft wide remnant can be used for a closet or hallway so it is not paid for twice.</p>
  ) },
];

export const RoomSizePage = () => {
  const r = getRoute("/carpet-cost-by-room-size/");
  const rooms = ROOM_SIZES.map((s) => ({ ...s, c: calcRoom(s.w, s.l) }));
  const r10 = rooms.find((x) => x.label === "10×12")!.c;
  return (
    <SeoPageShell route={r} faq={r.aeo} howTo={HOWTO_CALCULATOR} webApp>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Pick your room size in the table or enter exact measurements in the calculator. Every figure below is produced by the same formula as the tool, using Midwest labor rates.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <InstantAnswer>
        With standard nylon, a <Highlight>10×12 room costs {range(r10.standard)}</Highlight> installed and a <Highlight>12×12 room {range(rooms[3].c.standard)}</Highlight>. Across budget to premium carpet the full spread is wider, and rooms wider than 12 ft need a seam. Use the table for your size, then the calculator for your ZIP code.
      </InstantAnswer>
      <ProseBlock>
        <h2>Carpet cost by room size</h2>
        <p>Totals include carpet, padding and professional installation with a 10% waste allowance. Budget, standard and premium follow the tiers in the calculator; see <InternalLink to="/how-we-calculate/">how we calculate</InternalLink> for the rate bands.</p>
        <ResponsiveTable>
          <thead><tr><th>Room</th><th>Sq ft</th><th>Carpet to order (+10%)</th><th>Budget</th><th>Standard</th><th>Premium</th></tr></thead>
          <tbody>
            {rooms.map((x) => (
              <tr key={x.label}><td><strong>{x.label}</strong></td><td>{x.c.sqft}</td><td>{x.c.order} sq ft ({x.c.yards.toFixed(1)} sq yd)</td><td>{range(x.c.budget)}</td><td>{range(x.c.standard)}</td><td>{range(x.c.premium)}</td></tr>
            ))}
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>How much does it cost to carpet a 10x12 room?</h2>
        <p>A 10×12 room is 120 sq ft. With standard stain-resistant nylon it costs about <Highlight>{range(r10.standard)}</Highlight> installed, with budget polyester at {range(r10.budget)} and premium carpet at {range(r10.premium)}. Old carpet removal adds roughly {money(120 * 0.25)}-{money(120 * 0.5)} plus disposal, and furniture moving is typically $25-$75 per room.</p>

        <h2>Room-by-room notes</h2>
        {rooms.map((x) => (
          <div key={x.label}>
            <h3>{x.label} room: {range(x.c.standard)} with standard carpet</h3>
            {x.body(x.c)}
          </div>
        ))}

        <h2>Why roll width changes how much carpet you buy</h2>
        <p>Broadloom carpet is sold on rolls that are usually 12 ft wide, and some styles come 15 ft wide. A room is cut from full-width lengths, so what you pay for is the area of those lengths, not the area of the floor. The table shows the simplified layout for a 12 ft roll, choosing whichever direction wastes less.</p>
        <ResponsiveTable>
          <thead><tr><th>Room</th><th>Floor area</th><th>Pieces (drops)</th><th>Ordered on 12 ft roll</th><th>Seams</th></tr></thead>
          <tbody>
            {rooms.map((x) => (
              <tr key={x.label}><td>{x.label}</td><td>{x.c.sqft} sq ft</td><td>{x.c.drops}</td><td>{x.c.rollOrder} sq ft</td><td>{x.c.drops - 1}</td></tr>
            ))}
          </tbody>
        </ResponsiveTable>
        <p>This is a simplified layout. It ignores pattern repeat and pile direction, and installers often reuse remnants in closets and doorways, so treat it as a way to spot rooms where the real order may be larger than the 10% rule suggests. If your room is one of them, raise the waste factor in the calculator's Advanced Options or ask the installer for a seam diagram before you sign.</p>

        <h2>How to measure your room</h2>
        <ol>
          <li>Measure the longest and widest points of the floor, wall to wall, and round up to the next foot.</li>
          <li>For L-shaped or irregular rooms, split the floor into rectangles, measure each one and add the areas together.</li>
          <li>Add closets, alcoves and doorway thresholds that will be carpeted.</li>
          <li>Leave out fixed cabinets or built-ins that carpet will not run under.</li>
          <li>Enter the total in the calculator, then add stairs separately with the <InternalLink to="/stair-carpet-calculator/">stair carpet calculator</InternalLink>.</li>
        </ol>

        <h2>What changes the price of the same room</h2>
        <ul>
          <li><Highlight>Carpet fiber and face weight:</Highlight> polyester is cheapest, nylon sits in the middle and wool is the premium option.</li>
          <li><Highlight>Padding:</Highlight> 6-8 lb rebond is standard; memory foam or moisture-barrier pad costs more per square foot.</li>
          <li><Highlight>Removal and disposal:</Highlight> $0.25-$0.50 per sq ft plus a disposal fee.</li>
          <li><Highlight>Your region:</Highlight> enter a ZIP code and the calculator adjusts labor and disposal for your area.</li>
          <li><Highlight>Where you buy:</Highlight> big-box stores and local installers price labor differently; see the <InternalLink to="/lowes-vs-home-depot-carpet-installation/">Lowe's vs Home Depot comparison</InternalLink>.</li>
        </ul>
        <p>Carpeting more than one room? Use the <InternalLink to="/multi-room-carpet-calculator/">multi-room calculator</InternalLink> or the <InternalLink to="/cost-to-carpet-a-whole-house/">whole-house cost guide</InternalLink>, since rooms are summed before the waste factor is applied and one visit saves repeat trip charges.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.general} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /lowes-vs-home-depot-carpet-installation/
// ============================================================
export const LowesVsHomeDepotPage = () => {
  const r = getRoute("/lowes-vs-home-depot-carpet-installation/");
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">2026 side-by-side comparison of <Highlight>Lowe's vs Home Depot carpet installation</Highlight> — labor, materials, warranty, financing and promotions.</p>
      <div className="mt-6"><CarpetComparisonTool /></div>
      <InstantAnswer>
        <Highlight>Lowe's averages $0.50-$2.00/sq ft</Highlight> for carpet install labor in 2026; <Highlight>Home Depot averages $0.60-$2.10/sq ft</Highlight>. In our calculator Lowe's comes out <Highlight>about 5% cheaper</Highlight>, while Home Depot advertises a <Highlight>lifetime labor warranty</Highlight> versus Lowe's 1-year limited labor warranty.
      </InstantAnswer>
      <ProseBlock>
        <h2>Lowe's vs Home Depot — head-to-head 2026 pricing</h2>
        <ResponsiveTable>
          <thead><tr><th>Retailer</th><th>Labor $/sq ft</th><th>All-in installed</th><th>Promo floor</th></tr></thead>
          <tbody>
            <tr><td>Lowe's</td><td>$0.50-$2.00</td><td>$4.57-$7.34</td><td>Periodic free-install offers</td></tr>
            <tr><td>Home Depot</td><td>$0.60-$2.10</td><td>$4.81-$7.72</td><td>Install from $0.69/sq ft (advertised)</td></tr>
            <tr><td>Costco (member)</td><td>$0.45-$1.80</td><td>$4.09-$6.56</td><td>Shaw exclusive</td></tr>
            <tr><td>Local independent</td><td>$1.00-$3.50</td><td>$3.85-$6.18</td><td>Negotiable</td></tr>
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>Carpet brands carried — Lowe's vs Home Depot</h2>
        <ResponsiveTable>
          <thead><tr><th>Brand</th><th>Lowe's</th><th>Home Depot</th></tr></thead>
          <tbody>
            <tr><td>STAINMASTER</td><td>✅ Exclusive</td><td>❌</td></tr>
            <tr><td>LifeProof</td><td>❌</td><td>✅ Exclusive</td></tr>
            <tr><td>Home Decorators Collection</td><td>❌</td><td>✅ Exclusive</td></tr>
            <tr><td>Shaw Floors</td><td>✅</td><td>✅</td></tr>
            <tr><td>Mohawk SmartStrand</td><td>✅</td><td>✅</td></tr>
            <tr><td>TrafficMaster</td><td>❌</td><td>✅</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Installation warranty comparison</h2>
        <p><Highlight>Home Depot wins on warranty</Highlight>. Their LifeProof carpet includes a <Highlight>lifetime installation warranty</Highlight> — if a seam fails or carpet lifts, they fix it free for the life of the product. Lowe's offers a <Highlight>1-year install warranty</Highlight> across most product lines.</p>
        <ul>
          <li>Lowe's: 1-year install warranty, manufacturer carpet warranty (typically 10-25 years)</li>
          <li>Home Depot: Lifetime install warranty on LifeProof, 1-year on standard lines</li>
          <li>Both: free re-stretch within first year if visible bubbling appears</li>
        </ul>

        <h2>Financing options</h2>
        <p>Both retailers offer <Highlight>0% APR financing</Highlight> on $299+ purchases. Promotional periods run 6-24 months depending on purchase size and credit approval.</p>
        <ul>
          <li>Lowe's Advantage Card — 5% off everyday + 6-24 month 0% APR options</li>
          <li>Home Depot Consumer Credit Card — 6-24 month 0% APR on $299+ orders</li>
          <li>Project Loan options up to $55,000 at fixed APR — both retailers</li>
        </ul>

        <h2>Install scheduling — which is faster?</h2>
        <p>Home Depot averages <Highlight>7-14 days from order to install</Highlight>; Lowe's averages <Highlight>10-21 days</Highlight>. Both are slower during peak Spring (April-June) and pre-holiday (October-November). Empire Today wins on speed with <InternalLink to="/best-carpet-retailers-compared/">next-day install</InternalLink> in most metros.</p>

        <h2>Free in-home measurement</h2>
        <p>Both Lowe's and Home Depot offer free professional in-home measurement with a $35-$50 refundable deposit credited toward your final purchase. Costco includes free measurement at no deposit for members.</p>

        <h2>Install promotions at Lowe's and Home Depot</h2>
        <p>Both stores advertise installation offers, and the terms change often. When we checked their own pages in December 2026, <a href="https://www.lowes.com/l/Carpet-Installation-Services.html" target="_blank" rel="noopener nofollow">Lowe's carpet installation page</a> listed a free in-home measurement, a 1-year limited labor warranty, furniture moving for an additional charge and a separate offer of free carpet installation with a $499 minimum purchase on carpet priced at 99¢ per sq ft or more. <a href="https://www.homedepot.com/services/carpet-installation/" target="_blank" rel="noopener nofollow">Home Depot's carpet installation page</a> advertised an install offer with a minimum purchase and a lifetime labor warranty. Its offer changed between our two checks that month. Always read the current offer details in store, and see our guide to <InternalLink to="/99-dollar-carpet-installation-near-me/">$99 carpet installation deals</InternalLink> for what such offers usually leave out.</p>
        <ResponsiveTable>
          <thead><tr><th>As stated on the retailer's page (Dec 2026)</th><th>Lowe's</th><th>Home Depot</th></tr></thead>
          <tbody>
            <tr><td>Install price / offer</td><td>Free install, $499 min. purchase (carpet 99¢+/sq ft)</td><td>Install offer with a minimum purchase; check today's terms</td></tr>
            <tr><td>Labor warranty</td><td>1-year limited</td><td>Lifetime</td></tr>
            <tr><td>Furniture moving</td><td>Additional charge</td><td>Ask what is included</td></tr>
            <tr><td>Measurement</td><td>Free in-home</td><td>A fee may apply, credited to your purchase</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Verdict — which should you pick?</h2>
        <ul>
          <li><Highlight>Pick Lowe's if</Highlight>: you want STAINMASTER carpet or a current free-install offer fits your purchase.</li>
          <li><Highlight>Pick Home Depot if</Highlight>: you want LifeProof carpet or a lifetime labor warranty.</li>
          <li><Highlight>Pick a local installer if</Highlight>: you want to use your own carpet, beat both quotes by 10-20%, or have a complex install (pie stairs, multi-level patterns).</li>
        </ul>

        <h2>Related guides</h2>
        <p>Use our <InternalLink to="/lowes-carpet-installation-cost-calculator/">Lowe's carpet installation cost</InternalLink> comparison or <InternalLink to="/carpet-installation-cost-per-square-foot/">cost per square foot guide</InternalLink> for deeper pricing.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.retailer} />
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
    <SeoPageShell route={r} faq={r.aeo} howTo={HOWTO_CALCULATOR}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2"><Highlight>Lowe's charges $0.50-$2.00 per sq ft</Highlight> for carpet installation labor in 2026. Get an instant all-in installed estimate below.</p>
      <InstantAnswer>
        Lowe's carpet installation costs <Highlight>$4.57-$7.34 per square foot installed (standard carpet)</Highlight> in 2026 — labor $0.50-$2.00 + pad $0.30-$0.80 + carpet $1.00-$7.00. Lowe's also advertises periodic free-installation offers with minimum purchases; check the current terms before you buy.
      </InstantAnswer>
      <ProseBlock>
        <h2>Lowe's carpet install — 2026 line-item pricing</h2>
        <ResponsiveTable>
          <thead><tr><th>Line item</th><th>2026 price</th></tr></thead>
          <tbody>
            <tr><td>Labor (install only)</td><td>$0.50-$2.00 / sq ft</td></tr>
            <tr><td>Padding (6-8 lb)</td><td>$0.30-$0.80 / sq ft</td></tr>
            <tr><td>Carpet (budget → premium)</td><td>$1.00-$7.00 / sq ft</td></tr>
            <tr><td>Old carpet removal</td><td>$0.25-$0.50 / sq ft</td></tr>
            <tr><td>Disposal / haul-away</td><td>$50-$150 flat</td></tr>
            <tr><td>Stair add-on (per step)</td><td>$5-$15</td></tr>
            <tr><td>Furniture moving (per room)</td><td>$25-$75</td></tr>
            <tr><td>Install promotions</td><td>Periodic; check current offer terms</td></tr>
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>STAINMASTER carpet pricing at Lowe's</h2>
        <p>STAINMASTER is Lowe's exclusive premium carpet brand — solution-dyed nylon with industry-leading stain and wear warranties. 2026 pricing tiers:</p>
        <ResponsiveTable>
          <thead><tr><th>STAINMASTER line</th><th>$/sq ft material</th><th>Installed total</th></tr></thead>
          <tbody>
            <tr><td>Essentials</td><td>$2.00-$3.00</td><td>$3.80-$5.80</td></tr>
            <tr><td>PetProtect</td><td>$3.00-$4.50</td><td>$4.80-$7.30</td></tr>
            <tr><td>Active Family</td><td>$3.50-$5.00</td><td>$5.30-$7.80</td></tr>
            <tr><td>Luxerell</td><td>$5.00-$7.00</td><td>$6.80-$9.80</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Lowe's install offers: what the official page says</h2>
        <p><a href="https://www.lowes.com/l/Carpet-Installation-Services.html" target="_blank" rel="noopener nofollow">Lowe's carpet installation page</a> (checked December 2026) lists a free in-home measurement, installation backed by a 1-year limited labor warranty, furniture moving for an additional charge, pad installed when needed, and surface prep up to a 1/4-inch adjustment. A separate Lowe's flooring page advertised free carpet installation with a $499 minimum purchase on carpet priced at 99¢ per sq ft or more. Exact installation cost is given in the quote after measurement. Typical items that cost extra:</p>
        <ul>
          <li>Old carpet removal and disposal ("dump fees may apply")</li>
          <li>Furniture moving</li>
          <li>Stairs, which are usually priced per step</li>
          <li>Mileage fees for sites more than 20 miles from the store</li>
        </ul>

        <h2>Lowe's price match guarantee</h2>
        <p>Lowe's publishes a price-match policy and a separate install-project price guarantee. Conditions and exclusions apply, so read the current policy on Lowe's site before relying on it.</p>

        <h2>Lowe's financing for carpet</h2>
        <p>Lowe's carpet installation page advertised <Highlight>12 months special financing on installed flooring</Highlight> with a $299 minimum purchase (December 2026), subject to credit approval. Financing terms change, so confirm them at checkout.</p>

        <h2>How to get the lowest Lowe's carpet install quote</h2>
        <ol>
          <li>Book free in-home measurement (refundable $35-$50 deposit).</li>
          <li>Ask whether a current install offer applies to your carpet choice.</li>
          <li>Quote all rooms together to avoid repeat trip and minimum charges.</li>
          <li>Compare the written quote with a local independent installer.</li>
          <li>Get a competing <InternalLink to="/lowes-vs-home-depot-carpet-installation/">Home Depot quote</InternalLink> and request price match.</li>
        </ol>

        <h2>Lowe's vs Home Depot vs Costco</h2>
        <p>Compare Lowe's directly against <InternalLink to="/lowes-vs-home-depot-carpet-installation/">Home Depot</InternalLink>, or see our full <InternalLink to="/best-carpet-retailers-compared/">retailer comparison</InternalLink> for Costco, Empire Today and local installer pricing.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.retailer} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /carpet-installation-cost-per-square-foot/
// ============================================================
export const CostPerSqFtPage = () => {
  const r = getRoute("/carpet-installation-cost-per-square-foot/");
  return (
    <SeoPageShell route={r} faq={r.aeo} howTo={HOWTO_CALCULATOR}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2"><Highlight>Carpet installation cost per square foot</Highlight> is $0.50-$2.00 for labor and $3.25-$13.26 installed with carpet and pad. Enter your room below, then compare budget, standard and premium tiers.</p>
      <div className="mt-6"><FlagshipCalculator preset="perSqFt" /></div>
      <WorkedExample scenario="perSqFt" />
      <InstantAnswer>
        Carpet installation costs <Highlight>$0.50-$2.00 per sq ft for labor only</Highlight> in 2026. Fully installed (carpet + pad + labor) averages <Highlight>$3.25-$13.26 per sq ft</Highlight> across the US. Big-box retailers (Lowe's, Home Depot) are typically 10-30% cheaper than independent installers.
      </InstantAnswer>
      <ProseBlock>
        <h2>Carpet price per square foot by carpet tier</h2>
        <ResponsiveTable>
          <thead><tr><th>Tier</th><th>Carpet material $/sq ft</th><th>Installed $/sq ft</th><th>12x12 room</th></tr></thead>
          <tbody>
            <tr><td>Budget (polyester / olefin)</td><td>$2.00-$3.00</td><td>$3.25-$4.81</td><td>$467-$692</td></tr>
            <tr><td>Standard (nylon / Triexta)</td><td>$3.00-$5.00</td><td>$4.81-$7.72</td><td>$692-$1,112</td></tr>
            <tr><td>Premium (wool / high-density nylon)</td><td>$5.00-$9.00</td><td>$7.72-$13.26</td><td>$1,112-$1,909</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>2026 carpet cost per square foot by US region</h2>
        <ResponsiveTable>
          <thead><tr><th>Region</th><th>Labor $/sq ft</th><th>All-in installed</th></tr></thead>
          <tbody>
            <tr><td>Northeast (NY, MA, NJ, CT, PA)</td><td>$0.63-$2.50</td><td>$3.44-$14.03</td></tr>
            <tr><td>West Coast (CA, WA, OR)</td><td>$0.60-$2.40</td><td>$3.41-$13.92</td></tr>
            <tr><td>Midwest (OH, IL, MI, IN, WI)</td><td>$0.45-$1.80</td><td>$3.25-$13.26</td></tr>
            <tr><td>Southeast (TX, FL, GA, NC, TN)</td><td>$0.50-$2.00</td><td>$3.30-$13.48</td></tr>
            <tr><td>Mountain West (CO, AZ, UT, NV)</td><td>$0.55-$2.20</td><td>$3.36-$13.70</td></tr>
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>Labor cost vs fully installed cost — what's the difference?</h2>
        <p><Highlight>Labor-only pricing</Highlight> ($0.50-$2.00/sq ft) covers just the install crew's time — tearing up old carpet, installing pad, stretching new carpet, trimming and seaming. <Highlight>Fully installed pricing</Highlight> ($3.25-$13.26/sq ft) includes the carpet itself, the pad, labor, and typically old carpet removal.</p>

        <h2>Carpet cost per square foot by fiber type</h2>
        <ResponsiveTable>
          <thead><tr><th>Fiber</th><th>Material only</th><th>Installed total</th><th>Lifespan</th></tr></thead>
          <tbody>
            <tr><td>Olefin (polypropylene)</td><td>$0.75-$2.00</td><td>$3.05-$5.30</td><td>3-5 years</td></tr>
            <tr><td>Polyester (PET)</td><td>$1.00-$2.50</td><td>$3.30-$5.80</td><td>5-7 years</td></tr>
            <tr><td>Nylon</td><td>$2.50-$5.00</td><td>$4.80-$8.30</td><td>10-15 years</td></tr>
            <tr><td>Triexta (SmartStrand)</td><td>$3.00-$5.50</td><td>$5.30-$8.80</td><td>12-15 years</td></tr>
            <tr><td>Wool</td><td>$5.00-$15.00</td><td>$7.30-$18.30</td><td>15-25 years</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Why does carpet cost so much per square foot in 2026?</h2>
        <p>Installed pricing stacks five separate line items, each with its own $/sq ft cost:</p>
        <ul>
          <li><Highlight>Carpet</Highlight> $1.00-$7.00/sq ft (60-70% of total)</li>
          <li><Highlight>Padding</Highlight> $0.30-$0.80/sq ft (8-12% of total)</li>
          <li><Highlight>Labor</Highlight> $0.50-$2.00/sq ft (15-25% of total)</li>
          <li><Highlight>Removal & disposal</Highlight> $0.25-$0.50/sq ft + $50-$150 (5-8% of total)</li>
          <li><Highlight>Waste factor</Highlight> 10% added to carpet sq ft</li>
        </ul>

        <h2>Has carpet cost gone up in 2026?</h2>
        <p>Prices move with yarn and petrochemical costs, installer wages and regional demand, so quotes can change from one season to the next. We do not publish a year-over-year percentage because we do not track one; for labor trends see the <a href="https://www.bls.gov/ooh/construction-and-extraction/flooring-installers-and-tile-and-stone-setters.htm" target="_blank" rel="noopener nofollow">US Bureau of Labor Statistics</a> flooring installer data, and always confirm current pricing with a written local quote.</p>

        <h2>Big-box vs independent installer per sq ft</h2>
        <ResponsiveTable>
          <thead><tr><th>Source</th><th>Labor $/sq ft</th><th>All-in installed</th><th>Best for</th></tr></thead>
          <tbody>
            <tr><td>Lowe's</td><td>$0.50-$2.00</td><td>$4.57-$7.34</td><td>STAINMASTER, periodic free-install offers</td></tr>
            <tr><td>Home Depot</td><td>$0.60-$2.10</td><td>$4.81-$7.72</td><td>LifeProof, lifetime warranty</td></tr>
            <tr><td>Costco</td><td>$0.45-$1.80</td><td>$4.09-$6.56</td><td>Members, Shaw exclusive</td></tr>
            <tr><td>Local independent</td><td>$1.00-$3.50</td><td>$3.85-$6.18</td><td>Custom jobs, BYO carpet</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>How to lower your per-sq-ft cost</h2>
        <ol>
          <li>Bundle multiple rooms — saves $75-$150 trip fees per visit.</li>
          <li>Check current <InternalLink to="/99-dollar-carpet-installation-near-me/">carpet installation deals</InternalLink> before you buy.</li>
          <li>Pick mid-grade nylon ($4.80-$8.30 installed) — best 10-year value per sq ft.</li>
          <li>Get 3+ quotes; bundle one big-box quote with two local installers.</li>
          <li>For whole homes, see <InternalLink to="/cost-to-carpet-a-whole-house/">whole-house cost</InternalLink> for bulk-discount pricing.</li>
        </ol>

        <h2>Stairs are not priced per sq ft</h2>
        <p>Stair carpet is priced <Highlight>per step ($20-$70 each)</Highlight>, not per sq ft. The labor is 3-4× more complex than flat-room install. See our <InternalLink to="/stair-carpet-calculator/">stair carpet calculator</InternalLink>.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.general} />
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
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">What <Highlight>$99 carpet installation</Highlight> and free-install offers actually cover, what they leave out, and a calculator to see your real total.</p>
      <div className="mt-6"><FlagshipCalculator preset="promo99" /></div>
      <WorkedExample scenario="promo99" />
      <InstantAnswer>
        A "$99" or "free" carpet installation offer covers <Highlight>basic installation labor only</Highlight>, usually with a minimum carpet purchase. You still pay for carpet, pad, removal, stairs and extras, so the real total for a whole home is usually in the thousands.
      </InstantAnswer>
      <ProseBlock>
        <h2>What big-box stores advertise right now</h2>
        <p>Install offers change through the year, so treat any fixed "promo calendar" with caution. This is what the retailers' own pages said when we checked in December 2026:</p>
        <ResponsiveTable>
          <thead><tr><th>Retailer</th><th>Offer stated on its own page</th><th>Labor warranty</th></tr></thead>
          <tbody>
            <tr><td>Lowe's</td><td>Free carpet install with a $499 minimum purchase on carpet 99¢/sq ft or more; free in-home measurement</td><td>1-year limited</td></tr>
            <tr><td>Home Depot</td><td>Install offers with a minimum purchase. The offer differed between our two December checks, so open the page for today's terms</td><td>Lifetime</td></tr>
          </tbody>
        </ResponsiveTable>
        <p>Sources: <a href="https://www.lowes.com/l/Carpet-Installation-Services.html" target="_blank" rel="noopener nofollow">Lowe's carpet installation page</a>, <a href="https://lowes.com/l/shop/flooring-for-a-lifetime" target="_blank" rel="noopener nofollow">Lowe's flooring offers page</a> and <a href="https://www.homedepot.com/services/carpet-installation/" target="_blank" rel="noopener nofollow">Home Depot's carpet installation page</a>. Offers vary by store and can end without notice.</p>
        <GeoNote />

        <h2>What a "$99" or "free" install usually includes</h2>
        <ul>
          <li>✅ Basic installation labor for carpet bought from that retailer</li>
          <li>✅ Stretching, seaming and trimming at doorways</li>
          <li>✅ In-home measurement (often free)</li>
          <li>❌ The carpet itself and the pad</li>
          <li>❌ Old carpet removal and disposal</li>
          <li>❌ Stairs (usually priced per step)</li>
          <li>❌ Furniture moving at some retailers, and mileage fees for distant sites</li>
        </ul>

        <h2>Is $99 carpet installation legit?</h2>
        <p>Offers from large retailers are real, but they are tied to a minimum purchase and cover labor only. Before you sign, ask for a written quote that lists carpet, pad, removal, stairs and every fee separately, then compare that total with a quote that has no promotion. Ads that offer "$99 install" without naming a store often add per-room or minimum charges, so read the fine print.</p>

        <h2>Real-world example: a "$99" install on 1,000 sq ft</h2>
        <ResponsiveTable>
          <thead><tr><th>Line item</th><th>Cost</th></tr></thead>
          <tbody>
            <tr><td>Budget carpet (about 1,100 sq ft with waste, at $2.00-$3.00/sq ft)</td><td>$2,200-$3,300</td></tr>
            <tr><td>Padding (about $0.50-$0.65/sq ft)</td><td>$550-$715</td></tr>
            <tr><td>Promotional install labor</td><td>$99</td></tr>
            <tr><td>Old carpet removal & disposal (about $1.50/sq ft)</td><td>about $1,500</td></tr>
            <tr><td>13 stairs ($20-$70 per step)</td><td>$260-$910</td></tr>
          </tbody>
        </ResponsiveTable>
        <p>The headline $99 is a small share of the total. Run your own numbers in the calculator above, which uses the same rate bands as the rest of this site.</p>

        <h2>How to find a genuine carpet installation deal near you</h2>
        <ol>
          <li>Check the retailer's own installation page and weekly ad, not third-party listings.</li>
          <li>Confirm the offer applies at your local store and to the carpet you want.</li>
          <li>Book the in-home measurement and get the written quote with every line item.</li>
          <li>Ask whether removal, furniture moving and stairs are included or extra.</li>
          <li>Compare with <InternalLink to="/best-carpet-retailers-compared/">other retailers and local installers</InternalLink>.</li>
        </ol>

        <h2>Other ways to keep carpet costs down</h2>
        <p>Choose a budget or standard carpet tier, remove the old carpet yourself, and quote all rooms in one job. Our <InternalLink to="/carpet-installation-cost-per-square-foot/">carpet cost per square foot</InternalLink> guide shows how much each tier adds.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.retailer} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /3-rooms-of-carpet-for-399-deals/
// ============================================================
export const ReplaceCarpetPage = () => {
  const r = getRoute("/carpet-replacement-cost-calculator/");
  return (
    <SeoPageShell route={r} faq={r.aeo} howTo={HOWTO_CALCULATOR}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Replacing carpet costs <Highlight>$3.25-$13.26/sq ft installed</Highlight> in 2026 including removal, disposal and new install. Free <Highlight>carpet replacement cost calculator</Highlight> below.</p>
      <div className="mt-6"><FlagshipCalculator preset="replacement" /></div>
      <WorkedExample scenario="replacement" />
      <InstantAnswer>
        Replacing carpet costs <Highlight>$3.25-$13.26/sq ft installed</Highlight> in 2026, including old carpet removal ($0.25-$0.50/sq ft), disposal ($50-$150 haul-away), new 6-8 lb pad, new carpet, and labor. A 12×12 room costs $540-$1,374 to replace; a 1,500 sq ft home costs $5,675-$14,400.
      </InstantAnswer>
      <ProseBlock>
        <h2>Carpet replacement cost breakdown (2026)</h2>
        <ResponsiveTable>
          <thead><tr><th>Step</th><th>2026 price</th></tr></thead>
          <tbody>
            <tr><td>Old carpet removal</td><td>$0.25-$0.50 / sq ft</td></tr>
            <tr><td>Haul-away / disposal</td><td>$50-$150 flat</td></tr>
            <tr><td>New pad (6-8 lb)</td><td>$0.30-$0.80 / sq ft</td></tr>
            <tr><td>New carpet</td><td>$1.00-$7.00 / sq ft</td></tr>
            <tr><td>Install labor</td><td>$0.50-$2.00 / sq ft</td></tr>
            <tr><td>Subfloor repair (if needed)</td><td>$2-$8 / sq ft (rare)</td></tr>
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>When should I replace carpet vs clean it?</h2>
        <p><Highlight>Replace carpet if you see any of these signs</Highlight>:</p>
        <ul>
          <li>Visible matting or wear patterns in traffic lanes</li>
          <li>Persistent odors that survive professional cleaning</li>
          <li>Lifting seams or visible padding through the carpet</li>
          <li>Carpet older than 10 years (5-7 for high-traffic zones)</li>
          <li>Visible water damage, mildew, or pet stains down to the pad</li>
          <li>Allergy symptoms that don't improve with deep cleaning</li>
        </ul>
        <p>Otherwise, a $200-$400 deep clean extends carpet life 1-2 years.</p>

        <h2>How often should carpet be replaced?</h2>
        <ResponsiveTable>
          <thead><tr><th>Location</th><th>Typical lifespan</th></tr></thead>
          <tbody>
            <tr><td>Bedrooms (low traffic)</td><td>10-15 years</td></tr>
            <tr><td>Living rooms / family rooms</td><td>7-10 years</td></tr>
            <tr><td>Hallways & stairs</td><td>5-7 years</td></tr>
            <tr><td>Basements</td><td>8-12 years</td></tr>
            <tr><td>Rental units</td><td>5-7 years</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Carpet replacement cost by room size</h2>
        <ResponsiveTable>
          <thead><tr><th>Room</th><th>Sq ft</th><th>Replacement total</th></tr></thead>
          <tbody>
            <tr><td><InternalLink to="/carpet-cost-by-room-size/">10×12</InternalLink></td><td>120</td><td>$450-$1,150</td></tr>
            <tr><td><InternalLink to="/carpet-cost-by-room-size/">12×12</InternalLink></td><td>144</td><td>$540-$1,374</td></tr>
            <tr><td><InternalLink to="/carpet-cost-by-room-size/">15×15</InternalLink></td><td>225</td><td>$845-$2,140</td></tr>
            <tr><td><InternalLink to="/carpet-cost-by-room-size/">20×20</InternalLink></td><td>400</td><td>$1,500-$3,800</td></tr>
            <tr><td><InternalLink to="/cost-to-carpet-a-whole-house/">1,500 sq ft home</InternalLink></td><td>1,500</td><td>$5,675-$14,400</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Should I keep my old carpet pad?</h2>
        <p>Only if it's <Highlight>under 5 years old, undamaged, and the same density</Highlight> new carpet requires (typically 6-8 lb). Most pros recommend replacing pad together with carpet — pad costs $0.30-$0.80/sq ft and new carpet warranties usually require new pad. Saving on pad voids most install warranties.</p>

        <h2>Does removal cost extra?</h2>
        <p>Yes. Most retailers charge <Highlight>$0.25-$0.50/sq ft to remove old carpet</Highlight> and <Highlight>$50-$150 flat for haul-away disposal</Highlight>. A 1,500 sq ft home adds <Highlight>$425-$900 in removal costs</Highlight> on top of new install.</p>

        <h2>Subfloor inspection during replacement</h2>
        <p>When old carpet is pulled up, installers inspect the subfloor for damage. Common issues that add cost: <Highlight>squeaky boards</Highlight> ($50-$200 to screw down), <Highlight>water damage</Highlight> ($2-$8/sq ft for plywood replacement), or <Highlight>pet urine penetration</Highlight> ($100-$300 to seal subfloor with shellac). Budget 5-10% extra for surprises.</p>

        <h2>How to save money on carpet replacement</h2>
        <ol>
          <li>DIY removal — save $0.25-$0.50/sq ft by pulling up and bagging old carpet yourself.</li>
          <li>Ask whether a current install offer applies.</li>
          <li>Replace whole-home at once vs room-by-room — saves 10-20%.</li>
          <li>Choose mid-grade nylon over premium wool — $4,000+ savings on whole-home jobs.</li>
          <li>Get 3+ quotes; bundle <InternalLink to="/lowes-vs-home-depot-carpet-installation/">big-box</InternalLink> with 2 independent installers.</li>
        </ol>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.general} />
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
    <SeoPageShell route={r} faq={r.aeo} howTo={HOWTO_CALCULATOR}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2"><Highlight>Cost to carpet a whole house</Highlight> in 2026 — by square footage, with multi-room calculator below.</p>
      <div className="mt-6"><MultiRoomCalculator mode="whole-house" /></div>
      <WorkedExample scenario="wholeHouse" />
      <InstantAnswer>
        Carpeting a <Highlight>1,500 sq ft house costs $7,211-$11,583</Highlight>, a <Highlight>2,000 sq ft house costs $9,614-$15,444</Highlight>, and a <Highlight>2,500 sq ft house costs $12,018-$19,305</Highlight> with standard carpet fully installed in 2026, including carpet, padding and pro labor across all rooms.
      </InstantAnswer>
      <ProseBlock>
        <h2>Whole-house carpet cost by size (2026 US averages)</h2>
        <ResponsiveTable>
          <thead><tr><th>House size</th><th>Budget</th><th>Standard</th><th>Premium</th></tr></thead>
          <tbody>
            <tr><td>1,000 sq ft</td><td>$3,245-$4,807</td><td>$4,807-$7,722</td><td>$7,722-$13,255</td></tr>
            <tr><td>1,500 sq ft</td><td>$4,868-$7,211</td><td>$7,211-$11,583</td><td>$11,583-$19,883</td></tr>
            <tr><td>2,000 sq ft</td><td>$6,490-$9,614</td><td>$9,614-$15,444</td><td>$15,444-$26,510</td></tr>
            <tr><td>2,500 sq ft</td><td>$8,113-$12,018</td><td>$12,018-$19,305</td><td>$19,305-$33,138</td></tr>
            <tr><td>3,000 sq ft</td><td>$9,735-$14,421</td><td>$14,421-$23,166</td><td>$23,166-$39,765</td></tr>
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>How much of a US home is typically carpeted?</h2>
        <p>About <Highlight>50-65% of US home square footage is carpeted</Highlight> — usually bedrooms, stairs, hallways and basements. Kitchens, bathrooms, entryways and most living rooms typically use hard flooring (LVP, tile, hardwood). So a 2,000 sq ft house often has 1,000-1,300 sq ft of actual carpet.</p>

        <h2>3-bedroom house carpet cost</h2>
        <p>A typical US 3-bedroom house has <Highlight>1,200-1,800 sq ft of carpeted area</Highlight> (3 bedrooms, hallway, stairs, sometimes basement family room). Total installed cost <Highlight>$4,200-$16,200 in 2026</Highlight> depending on tier and stair count.</p>

        <h2>Whole-house cost line items</h2>
        <ul>
          <li><Highlight>Carpet</Highlight> for 1,500 carpeted sq ft (60% of home): $1,500-$10,500</li>
          <li><Highlight>Padding</Highlight>: $450-$1,200</li>
          <li><Highlight>Labor</Highlight>: $750-$3,000</li>
          <li><Highlight>Old carpet removal & disposal</Highlight>: $425-$900</li>
          <li><Highlight>Stairs</Highlight> (typical 13-step): $260-$910</li>
          <li><Highlight>Trip / setup</Highlight>: $75-$150 (one-time, vs $300-$600 if room-by-room)</li>
        </ul>

        <h2>Should I carpet the whole house at once?</h2>
        <p>Usually yes. One job avoids repeat trip and minimum charges, and larger orders are more likely to meet the minimum purchase on <InternalLink to="/99-dollar-carpet-installation-near-me/">free-install offers</InternalLink>. Replacing room-by-room over years can cost 30-50% more total. The only good reason to phase is cash flow — and even then, 0% APR financing (6-24 months) usually beats phased pricing.</p>

        <h2>Financing whole-house carpet</h2>
        <ul>
          <li><Highlight>Lowe's Advantage Card</Highlight>: 5% off everyday + 6-24 month 0% APR on $299+</li>
          <li><Highlight>Home Depot Consumer Credit Card</Highlight>: 6-24 month 0% APR on $299+</li>
          <li><Highlight>Project loans</Highlight>: both retailers offer fixed-APR loans up to $55,000</li>
          <li><Highlight>Empire Today</Highlight>: in-house financing with credit approval</li>
        </ul>

        <h2>How long does whole-house carpet install take?</h2>
        <ResponsiveTable>
          <thead><tr><th>House size</th><th>Install time</th></tr></thead>
          <tbody>
            <tr><td>1,000 sq ft</td><td>4-6 hours (1 day)</td></tr>
            <tr><td>1,500 sq ft</td><td>6-10 hours (1-2 days)</td></tr>
            <tr><td>2,000 sq ft</td><td>8-14 hours (2 days)</td></tr>
            <tr><td>2,500 sq ft + stairs</td><td>12-18 hours (2-3 days)</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Tips to save on whole-house carpet</h2>
        <ol>
          <li>Check current <InternalLink to="/99-dollar-carpet-installation-near-me/">install offers</InternalLink> and their minimum purchase.</li>
          <li>Pick <Highlight>mid-grade nylon</Highlight> ($5-$7/sq ft installed) for the best 10-year value.</li>
          <li>Bundle stairs and bedrooms in one install — saves $150-$300 trip fees.</li>
          <li>Get 3+ quotes; <InternalLink to="/lowes-vs-home-depot-carpet-installation/">compare big-box prices</InternalLink> against 2 local installers.</li>
          <li>Use the Lowe's Advantage Card 5% off + 0% financing for $400-$800 savings on a typical whole-home job.</li>
        </ol>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.general} />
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
    <SeoPageShell route={r} faq={r.aeo} howTo={HOWTO_CALCULATOR}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Add multiple rooms to get one combined installed <Highlight>multi-room carpet estimate</Highlight> — pad and labor included.</p>
      <div className="mt-6"><MultiRoomCalculator /></div>
      <WorkedExample scenario="multiRoom" />
      <InstantAnswer>
        For multiple rooms, add each room's sq ft (length × width), add <Highlight>10% per room for waste</Highlight>, then multiply by your all-in $/sq ft tier — Budget $3.25-$4.81, Standard $4.81-$7.72, Premium $7.72-$13.26. Add $20-$70 per stair step separately.
      </InstantAnswer>
      <ProseBlock>
        <h2>How to calculate carpet for multiple rooms</h2>
        <ol>
          <li>Measure each room's length × width in feet.</li>
          <li>Add 10% to each room individually for waste, seams and pattern matching.</li>
          <li>Add all rooms together to get total carpet sq ft to order.</li>
          <li>Multiply by your $/sq ft tier (Budget $3.25-$4.81, Standard $4.81-$7.72, Premium $7.72-$13.26 all-in).</li>
          <li>Add $20-$70 per stair step using the <InternalLink to="/stair-carpet-calculator/">stair carpet calculator</InternalLink>.</li>
          <li>Add $0.25-$0.50/sq ft + $50-$150 disposal for old carpet removal.</li>
        </ol>

        <h2>Example: 4-bedroom house multi-room estimate</h2>
        <ResponsiveTable>
          <thead><tr><th>Room</th><th>Sq ft</th><th>+ 10% waste</th><th>Standard tier</th></tr></thead>
          <tbody>
            <tr><td>Master 14×16</td><td>224</td><td>247</td><td>$1,357</td></tr>
            <tr><td>Bedroom 2 (12×12)</td><td>144</td><td>159</td><td>$873</td></tr>
            <tr><td>Bedroom 3 (10×12)</td><td>120</td><td>132</td><td>$727</td></tr>
            <tr><td>Bedroom 4 (10×11)</td><td>110</td><td>121</td><td>$666</td></tr>
            <tr><td>Hallway 4×20</td><td>80</td><td>88</td><td>$484</td></tr>
            <tr><td>13 stair add-on</td><td>—</td><td>—</td><td>$585</td></tr>
            <tr><td><Highlight>Total</Highlight></td><td><Highlight>678</Highlight></td><td><Highlight>747 sq ft</Highlight></td><td><Highlight>$4,692</Highlight></td></tr>
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>Why apply waste per room (not per total)?</h2>
        <p>Smaller rooms waste a higher % of carpet from a standard 12 ft roll. A 10×10 room from a 12 ft roll wastes about 17% (since you must trim 2 ft off the width). Applying <Highlight>10% per room</Highlight> better matches real-world cutting losses than 10% on the lump total.</p>

        <h2>How to handle rooms with closets or angles</h2>
        <p>Measure the largest rectangular footprint, then add closet/alcove dimensions <Highlight>separately</Highlight>. Round each room up to the nearest foot before adding 10% waste. For bay windows or angled corners, add 5-10% extra to that specific room.</p>

        <h2>Can I use different carpets in different rooms?</h2>
        <p>Yes — but use the <Highlight>same brand and line in connecting rooms</Highlight> (e.g., bedroom + hallway) to keep transitions clean. Bedrooms can use lower-grade carpet than family rooms and hallways without visual mismatch since they're separated by doors.</p>

        <h2>Should I order all rooms at once?</h2>
        <p>Yes. Ordering all rooms in one job ensures <Highlight>dye-lot match</Highlight> across the home and saves on trip fees ($75-$150 per visit). A larger order is also more likely to meet the minimum purchase on <InternalLink to="/99-dollar-carpet-installation-near-me/">free-install offers</InternalLink>.</p>

        <h2>Multi-room cost by carpet tier</h2>
        <ResponsiveTable>
          <thead><tr><th>Total carpeted sq ft</th><th>Budget</th><th>Standard</th><th>Premium</th></tr></thead>
          <tbody>
            <tr><td>500 sq ft (2 bedrooms + hallway)</td><td>$1,623-$2,404</td><td>$2,404-$3,861</td><td>$3,861-$6,628</td></tr>
            <tr><td>750 sq ft (3 bedrooms + hallway)</td><td>$2,434-$3,605</td><td>$3,605-$5,792</td><td>$5,792-$9,941</td></tr>
            <tr><td>1,000 sq ft (4 bedrooms + hallway)</td><td>$3,245-$4,807</td><td>$4,807-$7,722</td><td>$7,722-$13,255</td></tr>
            <tr><td>1,500 sq ft (full upstairs + basement)</td><td>$4,868-$7,211</td><td>$7,211-$11,583</td><td>$11,583-$19,883</td></tr>
          </tbody>
        </ResponsiveTable>

        <h2>Related calculators</h2>
        <p>For whole-house pricing see <InternalLink to="/cost-to-carpet-a-whole-house/">cost to carpet a whole house</InternalLink>. For single rooms use <InternalLink to="/">our main calculator</InternalLink>. For stair add-ons use the <InternalLink to="/stair-carpet-calculator/">stair calculator</InternalLink>.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.general} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ============================================================
// /best-carpet-retailers-compared/
// ============================================================
export const RetailersPage = () => {
  const r = getRoute("/best-carpet-retailers-compared/");
  const est = (id: string) => retailerPerSqFt(id);
  const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} target="_blank" rel="noopener nofollow">{children}</a>
  );
  return (
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">What five national sellers <Highlight>say on their own websites</Highlight> about price offers, labor warranty and speed, and what to get in writing before you sign.</p>
      <InstantAnswer>
        There is no single cheapest carpet store: offers change through the year and by location. For a <Highlight>long labor warranty</Highlight>, start with Home Depot. For <Highlight>speed</Highlight>, Empire Today installs in-stock carpet as soon as the next day in some areas. <Highlight>Costco members</Highlight> should check the current Shop Card offer. Then get two local quotes to compare.
      </InstantAnswer>
      <ProseBlock>
        <h2>Carpet store offers and warranties, checked December 30, 2026</h2>
        <ResponsiveTable>
          <thead><tr><th>Seller</th><th>Offer on its website</th><th>Labor warranty</th><th>Speed it states</th></tr></thead>
          <tbody>
            <tr><td><Ext href="https://www.lowes.com/l/Carpet-Installation-Services.html">Lowe's</Ext></td><td>12-month special financing on $299+ with its card; price guarantee on comparable install projects</td><td>1-year limited</td><td>10-14 days after measuring and payment in some markets</td></tr>
            <tr><td><Ext href="https://www.homedepot.com/services/carpet-installation/">Home Depot</Ext></td><td>Install offers with a minimum purchase; the terms change, so open the page</td><td>Lifetime</td><td>Faster installs on selected styles</td></tr>
            <tr><td><Ext href="https://www.costco.com/carpet-hardwood-laminate-flooring.html">Costco (Shaw)</Ext></td><td>10% Costco Shop Card on qualifying Shaw purchases</td><td>Ask the assigned dealer</td><td>Not stated</td></tr>
            <tr><td><Ext href="https://www.empiretoday.com/carpet">Empire Today</Ext></td><td>Up to 70% off its regular price on select styles, ends February 8, 2027</td><td>Limited installation warranty</td><td>As soon as next day, in-stock styles, select areas</td></tr>
            <tr><td><Ext href="https://50floor.com/current-specials/">50 Floor</Ext></td><td>70% off plus free installation, promo code CLOSEOUT70, terms apply</td><td>1 year</td><td>Says many jobs take one day</td></tr>
          </tbody>
        </ResponsiveTable>
        <p>A large "% off" is taken from the seller's own regular price, so it tells you little by itself. Compare the final written total for the same rooms.</p>

        <h2>Estimate your installed price first</h2>
        <p>These are our calculator's planning ranges for standard carpet with pad and labor. They are not prices published by the stores.</p>
        <ResponsiveTable>
          <thead><tr><th>Where you buy</th><th>Planning range per sq ft</th><th>12x12 room</th></tr></thead>
          <tbody>
            {([["Lowe's", "lowes"], ["Home Depot", "home-depot"], ["Costco", "costco"], ["Local installer", "local"]] as const).map(([name, id]) => (
              <tr key={id}><td>{name}</td><td>{est(id)}</td><td>{tierRange(144, "standard", { retailer: id } as never)}</td></tr>
            ))}
          </tbody>
        </ResponsiveTable>
        <GeoNote />
        <p>Use the <InternalLink to="/">carpet cost calculator</InternalLink> for your own room sizes.</p>

        <h2>"3 rooms of carpet for $399": can you still get it?</h2>
        <p>We did not find a $399 three-room price on 50 Floor's specials page on December 30, 2026. It advertised a percentage off with free installation instead. Local stores still run three-room bundles, and the headline price depends on limits like these:</p>
        <ul>
          <li><Highlight>A size cap.</Highlight> Ask for the total square feet covered, not the number of rooms.</li>
          <li><Highlight>Selected carpet only.</Highlight> Ask to see the exact style and its face weight.</li>
          <li><Highlight>Extras.</Highlight> Ask whether pad, old carpet removal, furniture moving, stairs and tax are included.</li>
        </ul>
        <p>For scale, three 12x12 rooms (432 sq ft) of budget carpet come to {tierRange(432, "budget")} in our calculator. If an offer is far below that, find out which item is missing.</p>

        <h2>How much does Home Depot charge to install carpet?</h2>
        <p>The store gives the exact price after measuring your home. Our planning range is <Highlight>{est("home-depot")} per sq ft</Highlight> installed with standard carpet and pad. When an install offer applies, check its minimum purchase and which carpets qualify. See <InternalLink to="/lowes-vs-home-depot-carpet-installation/">Lowe's vs Home Depot</InternalLink> for a direct comparison.</p>

        <h2>Which one suits your job?</h2>
        <ul>
          <li><Highlight>You plan to stay for years:</Highlight> compare Home Depot's lifetime labor warranty with the 1-year cover at Lowe's and 50 Floor.</li>
          <li><Highlight>You need it this week:</Highlight> ask Empire Today which in-stock styles can be installed the next day at your address.</li>
          <li><Highlight>You are a Costco member:</Highlight> count the Shop Card as a rebate, since you still pay the full price on the day.</li>
          <li><Highlight>You already have the carpet:</Highlight> call local installers and ask for a labor-only price.</li>
          <li><Highlight>You saw a "$99" ad:</Highlight> read what a <InternalLink to="/99-dollar-carpet-installation-near-me/">$99 carpet installation</InternalLink> leaves out first.</li>
        </ul>

        <h2>Seven lines every quote should show</h2>
        <ol>
          <li>Carpet style, color, and price per sq ft</li>
          <li>Square feet ordered, including waste</li>
          <li>Pad thickness and density</li>
          <li>Installation labor</li>
          <li>Old carpet removal and disposal</li>
          <li>Stairs, priced per step</li>
          <li>Furniture moving, trip fees and tax</li>
        </ol>
        <p>Ask three sellers to fill in the same seven lines. Then the totals can be compared fairly.</p>
      </ProseBlock>
      <AeoBlock qa={r.aeo!} />
      <AuthoritySources sources={SOURCES.retailer} />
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
    <SeoPageShell route={r} faq={r.aeo}>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Answers to the top 2026 <Highlight>carpet cost and installation questions</Highlight> — room sizes, stairs, Lowe's vs Home Depot, padding, removal and more.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <WorkedExample scenario="standard" />
      <ProseBlock>
        <h2>Carpet cost FAQ — top 2026 questions</h2>
        <p>This page is our topical hub answering the most-asked questions about US carpet installation pricing. Answers draw on published Lowe's, Home Depot and Empire Today price ranges and Bureau of Labor Statistics wage data, and the same formula as the calculators.</p>
      </ProseBlock>
      <ProseBlock>
        <h2>How to get an accurate carpet installation quote</h2>
        <ol>
          <li><Highlight>Measure every room</Highlight> and enter the totals in the calculator above to get a range before you talk to anyone.</li>
          <li><Highlight>Ask for an itemized quote</Highlight> showing carpet, pad, labor, removal, furniture moving, stairs and transitions as separate lines.</li>
          <li><Highlight>Compare like with like:</Highlight> carpet is sold by the square yard, labor often by the square foot, and quotes may mix the two.</li>
          <li><Highlight>Check the pad and warranty:</Highlight> the quote should name the pad's density and thickness, and say whether the carpet warranty requires it.</li>
          <li><Highlight>Ask who does the work:</Highlight> some stores subcontract installation, so ask about workmanship coverage and what happens if a seam fails.</li>
        </ol>

        <h2>What an installed price usually does not include</h2>
        <ul>
          <li>Removal and disposal of old carpet and pad, typically $0.25-$0.50 per sq ft plus a disposal fee.</li>
          <li>Moving heavy furniture, often $25-$75 per room.</li>
          <li>Stairs, which are priced per step rather than per square foot (see the <InternalLink to="/stair-carpet-calculator/">stair calculator</InternalLink>).</li>
          <li>Subfloor repair, leveling or removal of glued-down flooring.</li>
          <li>Transition strips, new baseboards or door trimming.</li>
        </ul>

        <h2>Carpet cost glossary</h2>
        <ul>
          <li><Highlight>Square yard:</Highlight> 9 square feet. Carpet material is commonly priced this way.</li>
          <li><Highlight>Face weight:</Highlight> ounces of fiber per square yard. Higher usually means denser and longer-lasting.</li>
          <li><Highlight>Rebond:</Highlight> pad made from recycled foam, the most common residential type.</li>
          <li><Highlight>Drop:</Highlight> one full-width length of carpet cut from the roll. Rooms wider than the roll need more than one drop and a seam.</li>
          <li><Highlight>Tack strip:</Highlight> the wood strip with pins around the room perimeter that holds stretched carpet in place.</li>
          <li><Highlight>Waste factor:</Highlight> the extra carpet ordered to cover trimming, seams and pattern matching. The calculator defaults to 10%; see <InternalLink to="/carpet-cost-by-room-size/">carpet cost by room size</InternalLink> for rooms where roll width pushes it higher.</li>
        </ul>

        <h2>Where to go next</h2>
        <p>For per-square-foot pricing by tier see the <InternalLink to="/carpet-installation-cost-per-square-foot/">carpet installation cost per square foot guide</InternalLink>. To compare retailers see <InternalLink to="/lowes-vs-home-depot-carpet-installation/">Lowe's vs Home Depot</InternalLink>, and for a full house see the <InternalLink to="/cost-to-carpet-a-whole-house/">whole-house cost guide</InternalLink>.</p>
      </ProseBlock>
      <FAQ />
      {r.aeo && <AeoBlock qa={r.aeo} />}
      <AuthoritySources sources={[...SOURCES.general, ...SOURCES.retailer]} />
      <RelatedCalculators slugs={r.relatedSlugs} />
    </SeoPageShell>
  );
};

// ── Carpet replacement page ─────────────────────────────────────────────
const REPLACE_SIZES: [string, number][] = [["10×12", 120], ["12×12", 144], ["15×15", 225], ["20×20", 400], ["1,000 sq ft", 1000], ["1,500 sq ft", 1500]];
const repRow = (sqft: number) => {
  const base = _est({ baseSqFt: sqft, quality: "standard" });
  const full = _est({ baseSqFt: sqft, quality: "standard", includeRemoval: true, includeFurniture: true });
  return { base: range([base.grandLow, base.grandHigh]), full: range([full.grandLow, full.grandHigh]), removal: money(full.removalCost) };
};

export const ReplacementPage = () => {
  const r = getRoute("/carpet-replacement-cost/");
  const r144 = repRow(144);
  return (
    <SeoPageShell route={r} faq={r.aeo} howTo={HOWTO_CALCULATOR} webApp>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">{r.h1}</h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">Replacing carpet costs more than carpeting a bare floor because the old carpet has to come out first. Tick the removal and furniture options in the calculator below to see the difference for your room.</p>
      <div className="mt-6"><FlagshipCalculator /></div>
      <InstantAnswer>
        Replacing carpet in a 12×12 room with standard carpet costs about <Highlight>{r144.full}</Highlight> including old-carpet removal, haul-away and furniture moving, versus {r144.base} for the new carpet, pad and installation alone.
      </InstantAnswer>
      <ProseBlock>
        <h2>What carpet replacement includes</h2>
        <p>A replacement job has two halves. The first half is taking the old floor out: moving furniture, cutting and rolling the old carpet, pulling the pad, scraping staples and clearing old tack strip. The second half is the same work as any new installation: new pad, new carpet, stretching, seaming and trimming at doorways. Quotes that only mention the second half are cheaper on paper and more expensive once removal is added.</p>
        <p>The figures on this page come from the same formula as the calculator above. Removal and haul-away is priced at about $1.50 per square foot of carpet area and moves with region; furniture moving is a flat allowance. See <InternalLink to="/how-we-calculate/">how we calculate</InternalLink> for every rate band.</p>

        <h2>Carpet replacement cost by size</h2>
        <ResponsiveTable>
          <thead><tr><th>Area</th><th>New carpet only (standard)</th><th>Removal alone</th><th>Replacement with removal + furniture</th></tr></thead>
          <tbody>
            {REPLACE_SIZES.map(([label, sq]) => { const x = repRow(sq); return (
              <tr key={label}><td><strong>{label}</strong></td><td>{x.base}</td><td>{x.removal}</td><td>{x.full}</td></tr>
            ); })}
          </tbody>
        </ResponsiveTable>
        <GeoNote />

        <h2>Repair or replace?</h2>
        <p>Not every worn carpet needs replacing. A burn, a pet accident in one spot or a ripple along a wall can often be fixed with a patch or a re-stretch for a fraction of the cost. Replacement makes sense when the problems are widespread rather than local.</p>
        <ul>
          <li><strong>Repair or clean when:</strong> damage is limited to one area, the carpet is flat and the backing is intact, or a professional clean removes the stain or smell.</li>
          <li><strong>Replace when:</strong> traffic lanes are matted through the room, odors come back after cleaning, the carpet has been wet and the pad stayed damp, seams are splitting, or the backing is crumbling.</li>
          <li><strong>Check the subfloor first when:</strong> there has been a leak or flooding. New carpet over a damp floor fails early and can grow mold.</li>
        </ul>

        <h2>What can raise the price</h2>
        <ul>
          <li><strong>Stairs.</strong> Priced per step, not per square foot, in our calculator at $20-$70 per step. Use the <InternalLink to="/stair-carpet-calculator/">stair carpet calculator</InternalLink> for a staircase.</li>
          <li><strong>Subfloor repair or leveling.</strong> Not included in our estimates; ask any installer to inspect the floor before quoting.</li>
          <li><strong>Pad upgrades.</strong> Moisture-barrier pad for basements costs more than basic foam; see the <InternalLink to="/carpet-padding-cost-guide/">carpet padding cost guide</InternalLink>.</li>
          <li><strong>Region.</strong> Labor and disposal vary by area; enter your ZIP in the calculator to apply the regional factor.</li>
        </ul>

        <h2>Can you save by removing the old carpet yourself?</h2>
        <p>Often, yes. Removal is labor and disposal, so doing it yourself takes that line out of the estimate. The job is physical rather than technical: cut the carpet into manageable strips, roll them, pull the pad and clear every staple. Check with your local waste service about disposal, since many haulers have size limits. Stretching and seaming new carpet needs specialist tools, so many homeowners remove the old floor themselves and hire a professional for installation only.</p>

        <h2>Questions to ask before you sign a quote</h2>
        <ol>
          <li>Does the price include removal and disposal of the old carpet and pad?</li>
          <li>Is furniture moving included, and which items will the crew not move?</li>
          <li>What pad is included, and what density or thickness is it?</li>
          <li>How is the subfloor inspected, and what happens if repairs are needed?</li>
          <li>Are stairs, closets and transitions priced separately?</li>
        </ol>
        <p>Compare written quotes line by line using the same list. For more on how room size changes the total, see <InternalLink to="/carpet-cost-by-room-size/">carpet cost by room size</InternalLink>, and for per-square-foot rates see <InternalLink to="/carpet-installation-cost-per-square-foot/">carpet installation cost per square foot</InternalLink>.</p>
      </ProseBlock>
    </SeoPageShell>
  );
};
