// Single source of truth for the carpet estimate math.
// Both the live FlagshipCalculator and the on-page "worked example" blocks
// call computeEstimate(), so published numbers can never drift from the tool.

export type CalculatorPreset =
  | "standard" | "perSqFt" | "replacement" | "lowes"
  | "promo99" | "deal399" | "commercial" | "compare" | "padding";

export const qualityTiers = {
  budget:   { label: 'Budget',   range: '$2–$3/sq ft', materialLow: 2.00, materialHigh: 3.00, installLow: 0.50, installHigh: 0.80, paddingLow: 0.50, paddingHigh: 0.65 },
  standard: { label: 'Standard', range: '$3–$5/sq ft', materialLow: 3.00, materialHigh: 5.00, installLow: 0.80, installHigh: 1.30, paddingLow: 0.65, paddingHigh: 0.85 },
  premium:  { label: 'Premium',  range: '$5–$9/sq ft', materialLow: 5.00, materialHigh: 9.00, installLow: 1.30, installHigh: 2.00, paddingLow: 0.85, paddingHigh: 1.25 },
};

export const retailerMultipliers: Record<string, { name: string; multiplier: number }> = {
  'home-depot': { name: 'Home Depot', multiplier: 1.0 },
  'lowes':      { name: "Lowe's",     multiplier: 0.95 },
  'costco':     { name: 'Costco',     multiplier: 0.85 },
  'menards':    { name: 'Menards',    multiplier: 0.90 },
  'local':      { name: 'Local Contractor', multiplier: 0.80 },
};

export const regionalMultipliers: Record<string, { name: string; multiplier: number }> = {
  northeast: { name: 'Northeast',     multiplier: 1.25 },
  west:      { name: 'West Coast',    multiplier: 1.20 },
  southeast: { name: 'Southeast',     multiplier: 1.00 },
  midwest:   { name: 'Midwest',       multiplier: 0.90 },
  southwest: { name: 'Southwest',     multiplier: 1.05 },
  mountain:  { name: 'Mountain West', multiplier: 1.10 },
};

export const paddingTypes: Record<string, { name: string; price: number }> = {
  basic:    { name: 'Basic Foam',       price: 0.65 },
  standard: { name: 'Standard Pad',     price: 0.85 },
  premium:  { name: 'Premium Cushion',  price: 1.25 },
  moisture: { name: 'Moisture Barrier', price: 1.45 },
};

export const HARDWOOD_MULT = 2.4;
export const PROMO99_FLAT = 99;
export const DEAL399_FLAT = 399;

// ── ZIP → region lookup ────────────────────────────────────────
// The first digit of a US ZIP code identifies a national postal area, which we
// map onto the same six labor regions used elsewhere in this file. Labor and
// disposal (removal/haul-away) are the two line items that move with local
// wage levels, so the regional factor is applied to those only. Source note:
// ZIP-area → state grouping is USPS-published; the regional cost factors
// themselves are our own estimates derived from sampled installer quotes
// (see /how-we-calculate/).
const ZIP_PREFIX_REGION: Record<string, keyof typeof regionalMultipliers> = {
  "0": "northeast", "1": "northeast",
  "2": "southeast", "3": "southeast",
  "4": "midwest",   "5": "midwest",   "6": "midwest",
  "7": "southwest",
  "8": "mountain",
  "9": "west",
};

/** Returns the labor region for a 5-digit US ZIP, or null when unusable. */
export function regionFromZip(zip?: string): keyof typeof regionalMultipliers | null {
  if (!zip) return null;
  const z = zip.trim();
  if (!/^\d{5}$/.test(z)) return null;
  return ZIP_PREFIX_REGION[z[0]] ?? null;
}

export interface EstimateInput {
  preset?: CalculatorPreset;
  baseSqFt: number;
  quality?: keyof typeof qualityTiers;
  installMode?: 'professional' | 'diy';
  wastePercentage?: number;
  paddingType?: string;
  stairCount?: number;
  stairType?: 'straight' | 'lshaped';
  includeRemoval?: boolean;
  includeFurniture?: boolean;
  retailer?: string;
  region?: string;
  isBasement?: boolean;
  /** 5-digit US ZIP. When valid it overrides `region` for labor + disposal. */
  zip?: string;
}

export interface Estimate {
  totalSqFt: number;
  totalSqYd: number;
  adjSqFt: number;
  carpetLow: number; carpetHigh: number;
  paddingLow: number; paddingHigh: number;
  installLow: number; installHigh: number;
  stairsCost: number;
  removalCost: number;
  furnitureCost: number;
  grandLow: number; grandHigh: number;
  typical: number;
  /** Region actually used for labor/disposal, and whether a ZIP set it. */
  regionUsed: string;
  zipApplied: boolean;
}

export function computeEstimate(input: EstimateInput): Estimate {
  const {
    preset = "standard",
    baseSqFt,
    quality = "standard",
    installMode = "professional",
    wastePercentage = 10,
    paddingType = "standard",
    stairCount = 0,
    stairType = "straight",
    includeRemoval = false,
    includeFurniture = false,
    retailer = "",
    region = "midwest",
    isBasement = false,
    zip,
  } = input;

  const zipRegion = regionFromZip(zip);
  const effRegion = zipRegion ?? region;
  const tier = qualityTiers[quality];
  const waste = 1 + wastePercentage / 100;
  const retMul = retailer ? (retailerMultipliers[retailer]?.multiplier ?? 1) : 1;
  const regMul = regionalMultipliers[effRegion]?.multiplier ?? 1;
  const baseMul = isBasement ? 1.15 : 1;

  const adjSqFt = baseSqFt * waste;

  const carpetLow  = adjSqFt * tier.materialLow  * retMul;
  const carpetHigh = adjSqFt * tier.materialHigh * retMul;

  const paddingLow  = adjSqFt * tier.paddingLow  * retMul * baseMul;
  const paddingHigh = adjSqFt * tier.paddingHigh * retMul * baseMul;

  const installLow  = installMode === 'professional' ? adjSqFt * tier.installLow  * regMul * baseMul * retMul : 0;
  const installHigh = installMode === 'professional' ? adjSqFt * tier.installHigh * regMul * baseMul * retMul : 0;

  const steps = stairCount || 0;
  const stairTypeMul = stairType === 'lshaped' ? 1.3 : 1;
  const stairsCostLow  = steps * 20 * stairTypeMul * retMul;
  const stairsCostHigh = steps * 70 * stairTypeMul * retMul;

  // Removal + haul-away is labor/disposal, so it carries the regional factor.
  const removalCost = includeRemoval ? adjSqFt * 1.50 * regMul : 0;
  const furnitureCost = includeFurniture ? 100 * retMul : 0;

  const grandLow  = carpetLow  + paddingLow  + installLow  + stairsCostLow  + removalCost + furnitureCost;
  const grandHigh = carpetHigh + paddingHigh + installHigh + stairsCostHigh + removalCost + furnitureCost;

  let finalLow = grandLow, finalHigh = grandHigh, finalInstallLow = installLow, finalInstallHigh = installHigh;
  if (preset === "promo99" && installMode === "professional") {
    finalInstallLow = PROMO99_FLAT; finalInstallHigh = PROMO99_FLAT;
    finalLow = carpetLow + paddingLow + PROMO99_FLAT + stairsCostLow + removalCost + furnitureCost;
    finalHigh = carpetHigh + paddingHigh + PROMO99_FLAT + stairsCostHigh + removalCost + furnitureCost;
  } else if (preset === "deal399" && installMode === "professional") {
    finalInstallLow = DEAL399_FLAT; finalInstallHigh = DEAL399_FLAT;
    finalLow = carpetLow + paddingLow + DEAL399_FLAT + stairsCostLow + removalCost + furnitureCost;
    finalHigh = carpetHigh + paddingHigh + DEAL399_FLAT + stairsCostHigh + removalCost + furnitureCost;
  } else if (preset === "commercial") {
    finalLow = grandLow * 0.85; finalHigh = grandHigh * 0.85;
  } else if (preset === "padding") {
    finalLow = paddingLow; finalHigh = paddingHigh;
    finalInstallLow = 0; finalInstallHigh = 0;
  }

  return {
    totalSqFt: baseSqFt,
    totalSqYd: baseSqFt / 9,
    adjSqFt,
    carpetLow, carpetHigh,
    paddingLow, paddingHigh,
    installLow: finalInstallLow, installHigh: finalInstallHigh,
    stairsCost: (stairsCostLow + stairsCostHigh) / 2,
    removalCost,
    furnitureCost,
    grandLow: finalLow,
    grandHigh: finalHigh,
    typical: (finalLow + finalHigh) / 2,
    regionUsed: regionalMultipliers[effRegion]?.name ?? "National average",
    zipApplied: Boolean(zipRegion),
  };
}

// ── Worked-example scenarios (one realistic scenario per calculator page) ──

export interface Scenario { label: string; note: string; input: EstimateInput; }

export const SCENARIOS: Record<string, Scenario> = {
  standard:    { label: "12 × 15 ft living room (180 sq ft), standard nylon, professional install", note: "Midwest labor rates, 10% waste, standard 6–8 lb rebond pad.", input: { preset: "standard", baseSqFt: 180 } },
  perSqFt:     { label: "12 × 15 ft room (180 sq ft), standard carpet", note: "Divide each line by 180 sq ft to see the true $/sq ft installed rate.", input: { preset: "perSqFt", baseSqFt: 180 } },
  replacement: { label: "300 sq ft (20 × 15 ft) with old carpet removal and haul-away", note: "Removal billed at $1.50 per sq ft of ordered carpet.", input: { preset: "replacement", baseSqFt: 300, includeRemoval: true } },
  lowes:       { label: "12 × 15 ft room (180 sq ft) at Lowe's pricing", note: "Lowe's retailer multiplier of 0.95 applied to material, pad and labor.", input: { preset: "lowes", baseSqFt: 180, retailer: "lowes" } },
  promo99:     { label: "Whole-home 900 sq ft, budget carpet, $99 flat install labor", note: "The $99 covers labor only — carpet and pad are still priced per sq ft.", input: { preset: "promo99", baseSqFt: 900, quality: "budget" } },
  deal399:     { label: "3 rooms totalling 360 sq ft, budget carpet, $399 flat install", note: "$399 replaces the labor line; material and pad are billed separately.", input: { preset: "deal399", baseSqFt: 360, quality: "budget" } },
  commercial:  { label: "2,000 sq ft office floor, commercial-grade specification", note: "Commercial spec applies a 0.85 factor to the residential total.", input: { preset: "commercial", baseSqFt: 2000 } },
  compare:     { label: "12 × 15 ft room (180 sq ft) — carpet baseline", note: `Hardwood for the same room runs about ${HARDWOOD_MULT}× the carpet installed total.`, input: { preset: "compare", baseSqFt: 180 } },
  padding:     { label: "12 × 15 ft room (180 sq ft), pad only", note: "Padding is priced on ordered square footage, waste included.", input: { preset: "padding", baseSqFt: 180 } },
  stairs:      { label: "13 straight box stairs, no room carpet", note: "Stairs are priced per step at $20–$70, ×1.3 for L-shaped or winder flights.", input: { preset: "standard", baseSqFt: 0, stairCount: 13 } },
  multiRoom:   { label: "Two bedrooms — 12 × 12 ft plus 10 × 12 ft (264 sq ft total)", note: "Rooms are summed first, then the waste factor is applied to the total.", input: { preset: "standard", baseSqFt: 264 } },
  wholeHouse:  { label: "Whole house — living room, 3 bedrooms and hallway (1,020 sq ft)", note: "Every room is summed, then waste, material, pad and labor are applied once.", input: { preset: "standard", baseSqFt: 1020 } },
};

// ── Commercial estimate (total sq ft, tile vs broadloom, pro install only) ──
export const commercialTypes = {
  tile:      { label: "Carpet Tile", materialLow: 2.00, materialHigh: 4.50, laborLow: 0.75, laborHigh: 1.50 },
  broadloom: { label: "Broadloom",   materialLow: 1.50, materialHigh: 3.50, laborLow: 0.60, laborHigh: 1.20 },
};
export interface CommercialEstimate {
  sqFt: number; adjSqFt: number; materialLow: number; materialHigh: number;
  laborLow: number; laborHigh: number; totalLow: number; totalHigh: number; region: string;
}
export function computeCommercial(sqFt: number, type: keyof typeof commercialTypes, zip?: string): CommercialEstimate {
  const t = commercialTypes[type];
  // Tiles need ~5% overage; broadloom seams/cuts need ~10%.
  const adjSqFt = sqFt * (type === "tile" ? 1.05 : 1.10);
  const regionKey = regionFromZip(zip) ?? "southeast";
  const m = regionalMultipliers[regionKey].multiplier;
  const materialLow = adjSqFt * t.materialLow, materialHigh = adjSqFt * t.materialHigh;
  const laborLow = sqFt * t.laborLow * m, laborHigh = sqFt * t.laborHigh * m;
  return { sqFt, adjSqFt, materialLow, materialHigh, laborLow, laborHigh,
    totalLow: materialLow + laborLow, totalHigh: materialHigh + laborHigh,
    region: regionFromZip(zip) ? regionalMultipliers[regionKey].name : "National average" };
}
