// Shareable calculator permalinks. Inputs are encoded as query params so a link
// reopens the calculator prefilled. These URLs must never be indexed — see
// SEO.tsx, which emits robots=noindex + a canonical back to the clean route
// whenever any of these params is present.
export const PERMALINK_KEYS = [
  "length", "width", "quality", "install", "stairs", "stairType",
  "zip", "waste", "padding", "retailer", "region", "removal", "furniture", "basement", "tab",
] as const;

export type PermalinkKey = typeof PERMALINK_KEYS[number];

export function hasPermalinkParams(search: string): boolean {
  const p = new URLSearchParams(search);
  return PERMALINK_KEYS.some(k => p.has(k));
}

export function readPermalink(search: string): Partial<Record<PermalinkKey, string>> {
  const p = new URLSearchParams(search);
  const out: Partial<Record<PermalinkKey, string>> = {};
  for (const k of PERMALINK_KEYS) { const v = p.get(k); if (v !== null) out[k] = v; }
  return out;
}

export function buildPermalink(basePath: string, values: Partial<Record<PermalinkKey, string>>): string {
  const p = new URLSearchParams();
  for (const k of PERMALINK_KEYS) { const v = values[k]; if (v !== undefined && v !== "") p.set(k, v); }
  const origin = typeof window !== "undefined" ? window.location.origin : "https://carpetcostcalc.site";
  return `${origin}${basePath}?${p.toString()}`;
}
