import { computeEstimate, type EstimateInput } from "./carpet-calc";

/**
 * Single source of truth for dollar figures shown as static copy.
 * Every number is produced by the same engine the calculator uses
 * (computeEstimate, Midwest labor, 10% waste), so copy and tool never disagree.
 */
export const fmt = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
export const rng = (lo: number, hi: number) => `${fmt(lo)}-${fmt(hi)}`;
const fmt2 = (n: number) => `$${n.toFixed(2)}`;

type Tier = "budget" | "standard" | "premium";

const est = (sqFt: number, quality: Tier, extra: Partial<EstimateInput> = {}) =>
  computeEstimate({ baseSqFt: sqFt, quality, ...extra } as EstimateInput);

/** Range for one quality tier. */
export const tierRange = (sqFt: number, quality: Tier = "standard", extra: Partial<EstimateInput> = {}) => {
  const e = est(sqFt, quality, extra);
  return rng(e.grandLow, e.grandHigh);
};

/** Range across budget-low to premium-high. */
export const allTierRange = (sqFt: number) =>
  rng(est(sqFt, "budget").grandLow, est(sqFt, "premium").grandHigh);

/** Installed $/sq ft for a tier. */
export const perSqFt = (quality: Tier) => {
  const e = est(100, quality);
  return `${fmt2(e.grandLow / 100)}-${fmt2(e.grandHigh / 100)}`;
};

/** Installed $/sq ft from cheapest to most expensive tier. */
export const perSqFtAll = () =>
  `${fmt2(est(100, "budget").grandLow / 100)}-${fmt2(est(100, "premium").grandHigh / 100)}`;

/** Whole-dollar $/sq ft, e.g. "$3-$13", for compact headlines. */
export const perSqFtAllShort = () =>
  `$${(est(100, "budget").grandLow / 100).toFixed(2)}-$${(est(100, "premium").grandHigh / 100).toFixed(2)}`;

/** Installed $/sq ft for one retailer at the standard tier. */
export const retailerPerSqFt = (retailer: string, quality: Tier = "standard") => {
  const e = est(100, quality, { retailer } as Partial<EstimateInput>);
  return `${fmt2(e.grandLow / 100)}-${fmt2(e.grandHigh / 100)}`;
};
