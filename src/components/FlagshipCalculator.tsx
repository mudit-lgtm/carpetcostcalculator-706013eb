import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Link, useLocation } from 'react-router-dom';
import { computeEstimate, qualityTiers, retailerMultipliers, regionalMultipliers, paddingTypes, type Estimate } from '@/lib/carpet-calc';
import { downloadEstimatePdf } from '@/lib/estimate-pdf';
import { buildPermalink, readPermalink } from '@/lib/permalink';
import { Calculator, DollarSign, Download, Printer, Plus, Trash2, Settings, ChevronRight, Link2, Check } from "lucide-react";

// ─── Pricing Data ───────────────────────────────────────────────

const quickPresets = [
  { label: '10×10', l: 10, w: 10 },
  { label: '10×12', l: 10, w: 12 },
  { label: '12×12', l: 12, w: 12 },
  { label: '15×15', l: 15, w: 15 },
  { label: '20×20', l: 20, w: 20 },
];

// ─── Types ──────────────────────────────────────────────────────

interface Room { name: string; length: string; width: string; }

// ─── Component ──────────────────────────────────────────────────

export type CalculatorPreset =
  | "standard"
  | "perSqFt"
  | "replacement"
  | "lowes"
  | "promo99"
  | "deal399"
  | "commercial"
  | "compare"
  | "padding";

interface FlagshipCalculatorProps {
  preset?: CalculatorPreset;
}

const PRESET_META: Record<CalculatorPreset, { title: string; description: string; badge?: string }> = {
  standard:   { title: "Carpet & Installation Cost Calculator",             description: "Enter your room size — get an instant carpet + padding + installation estimate." },
  perSqFt:    { title: "Cost per Square Foot Calculator",                    description: "Enter total sq ft — see the $/sq ft breakdown for carpet, pad, labor and waste.", badge: "$/sq ft view" },
  replacement:{ title: "Carpet Replacement Cost Calculator",                 description: "Includes old carpet removal, disposal haul-away and new carpet install.", badge: "Removal included" },
  lowes:      { title: "Lowe's Carpet Installation Cost Calculator",         description: "Locked to Lowe's 2026 labor band ($0.50–$2.00/sq ft) with STAINMASTER pricing.", badge: "Lowe's pricing" },
  promo99:    { title: "$99 Carpet Installation Estimator",                  description: "Flat $99 install labor on qualifying whole-home purchase — carpet + pad priced separately.", badge: "$99 promo" },
  deal399:    { title: "3 Rooms for $399 — Real Cost Estimator",             description: "Flat $399 install cap for 3 rooms up to 360 sq ft. See upcharges for stairs, oversize rooms and premium pad.", badge: "$399 deal" },
  commercial: { title: "Commercial Carpet Installation Cost Calculator",     description: "Office, retail, church and hospitality pricing — glue-down broadloom or carpet tile.", badge: "Commercial" },
  compare:    { title: "Carpet vs Hardwood — Cost Comparison Calculator",    description: "Side-by-side carpet vs hardwood installed cost for the same room size.", badge: "vs Hardwood" },
  padding:    { title: "Carpet Padding Cost Calculator",                     description: "Pad-only estimate by density (6–8 lb rebond, memory foam, moisture barrier) and thickness.", badge: "Padding only" },
};

export const FlagshipCalculator = ({ preset = "standard" }: FlagshipCalculatorProps = {}) => {
  const presetMeta = PRESET_META[preset];
  const location = useLocation();
  // Shareable permalink: ?length=12&width=15&quality=standard&zip=75201…
  // SEO.tsx noindexes + canonicalises these states so they never get indexed.
  const shared = readPermalink(location.search);
  const HARDWOOD_MULT = 2.4; // hardwood ~ 2.4× carpet installed cost
  const PROMO99_FLAT = 99;
  const DEAL399_FLAT = 399;
  // Core inputs
  const [length, setLength] = useState(shared.length ?? '12');
  const [width, setWidth] = useState(shared.width ?? '12');
  const [quality, setQuality] = useState<'budget' | 'standard' | 'premium'>(
    (shared.quality as 'budget' | 'standard' | 'premium') ??
    (preset === "commercial" ? "standard" : preset === "promo99" || preset === "deal399" ? "budget" : "standard")
  );
  const [installMode, setInstallMode] = useState<'professional' | 'diy'>(shared.install === 'diy' ? 'diy' : 'professional');
  const [zipCode, setZipCode] = useState(shared.zip ?? '');
  const [copied, setCopied] = useState(false);

  // Stairs
  const [includeStairs, setIncludeStairs] = useState(Boolean(shared.stairs && shared.stairs !== '0'));
  const [stairCount, setStairCount] = useState(shared.stairs && shared.stairs !== '0' ? shared.stairs : '13');
  const [stairType, setStairType] = useState<'straight' | 'lshaped'>(shared.stairType === 'lshaped' ? 'lshaped' : 'straight');

  // Multi-room
  const [rooms, setRooms] = useState<Room[]>([
    { name: 'Bedroom 1', length: '12', width: '12' },
    { name: 'Bedroom 2', length: '10', width: '12' },
  ]);

  // Advanced
  const [wastePercentage, setWastePercentage] = useState<number[]>([Number(shared.waste) || 10]);
  const [paddingType, setPaddingType] = useState(shared.padding ?? 'standard');
  const [includeRemoval, setIncludeRemoval] = useState(shared.removal ? shared.removal === '1' : preset === "replacement");
  const [includeFurniture, setIncludeFurniture] = useState(shared.furniture === '1');
  const [retailer, setRetailer] = useState(shared.retailer ?? (preset === "lowes" ? "lowes" : ""));
  const [region, setRegion] = useState(shared.region ?? 'midwest');
  const [isBasement, setIsBasement] = useState(shared.basement === '1');

  // Tab state
  const [activeTab, setActiveTab] = useState(shared.tab ?? 'single');

  // Result
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [compareRetail, setCompareRetail] = useState(false);
  const [lowesEstimate, setLowesEstimate] = useState<Estimate | null>(null);

  // ─── Calculation ────────────────────────────────────────────

  const calculate = useCallback(() => {
    let baseSqFt = 0;
    if (activeTab === 'single') {
      baseSqFt = (parseFloat(length) || 0) * (parseFloat(width) || 0);
    } else {
      rooms.forEach(r => { baseSqFt += (parseFloat(r.length) || 0) * (parseFloat(r.width) || 0); });
    }
    if (baseSqFt <= 0 && !includeStairs) return;
    const showStairs = (activeTab === 'combo' || (activeTab === 'single' && includeStairs));
    const input = {
      preset, baseSqFt, quality, installMode,
      wastePercentage: wastePercentage[0],
      paddingType,
      stairCount: showStairs ? (parseInt(stairCount) || 0) : 0,
      stairType, includeRemoval, includeFurniture, retailer, region, isBasement,
      zip: zipCode,
    };
    setEstimate(computeEstimate(input));
    setLowesEstimate(computeEstimate({ ...input, retailer: 'lowes' }));
  }, [length, width, quality, installMode, includeStairs, stairCount, stairType, rooms, wastePercentage, paddingType, includeRemoval, includeFurniture, retailer, region, isBasement, activeTab, preset, zipCode]);

  // Auto-calculate on input change
  useEffect(() => { calculate(); }, [calculate]);

  // ─── Multi-room helpers ─────────────────────────────────────

  const addRoom = () => setRooms(prev => [...prev, { name: `Room ${prev.length + 1}`, length: '12', width: '10' }]);
  const removeRoom = (i: number) => setRooms(prev => prev.filter((_, idx) => idx !== i));
  const updateRoom = (i: number, field: keyof Room, value: string) => {
    setRooms(prev => prev.map((r, idx) => idx === i ? { ...r, [field]: value } : r));
  };

  // ─── PDF / Print ────────────────────────────────────────────

  const estimateInputs = () => [
    activeTab === 'single' ? `Room: ${length} ft × ${width} ft` : `Rooms: ${rooms.map(r => `${r.name} ${r.length}×${r.width}`).join(', ')}`,
    `Carpet quality: ${qualityTiers[quality].label} (${qualityTiers[quality].range})`,
    `Installation: ${installMode === 'professional' ? 'Professional' : 'DIY (materials only)'}`,
    `Waste factor: ${wastePercentage[0]}%`,
    `Padding: ${paddingTypes[paddingType]?.name ?? paddingType}`,
    includeStairs || activeTab === 'combo' ? `Stairs: ${stairCount} ${stairType === 'lshaped' ? 'L-shaped' : 'straight'} steps` : '',
    retailer ? `Retailer: ${retailerMultipliers[retailer]?.name}` : 'Retailer: national average',
    zipCode ? `ZIP code: ${zipCode}` : `Region: ${regionalMultipliers[region]?.name}`,
    includeRemoval ? 'Includes old carpet removal & haul-away' : '',
    includeFurniture ? 'Includes furniture moving' : '',
    isBasement ? 'Basement installation (+15% moisture protection)' : '',
  ];

  const downloadPDF = async () => {
    if (!estimate) return;
    await downloadEstimatePdf(estimate, {
      heading: presetMeta.title,
      inputs: estimateInputs(),
    }, 'carpet-cost-estimate.pdf');
  };

  const shareLink = () => {
    const url = buildPermalink(location.pathname, {
      length, width, quality, install: installMode,
      stairs: (includeStairs || activeTab === 'combo') ? stairCount : '0',
      stairType, zip: zipCode, waste: String(wastePercentage[0]),
      padding: paddingType, retailer, region,
      removal: includeRemoval ? '1' : '0',
      furniture: includeFurniture ? '1' : '0',
      basement: isBasement ? '1' : '0',
      tab: activeTab,
    });
    if (navigator.clipboard) navigator.clipboard.writeText(url);
    window.history.replaceState(null, '', url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // ─── Shared Inputs ──────────────────────────────────────────

  const renderQualityAndInstall = () => (
    <div className="space-y-4">
      {/* Quality Tier */}
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Carpet Quality</Label>
        <RadioGroup value={quality} onValueChange={(v) => setQuality(v as typeof quality)} className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {Object.entries(qualityTiers).map(([key, tier]) => (
            <Label
              key={key}
              htmlFor={`q-${key}`}
              className={`flex flex-col items-center gap-0.5 rounded-lg border-2 p-2 sm:p-3 cursor-pointer transition-all text-center min-h-[44px] ${quality === key ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}
            >
              <RadioGroupItem value={key} id={`q-${key}`} className="sr-only" />
              <span className="font-semibold text-xs sm:text-sm">{tier.label}</span>
              <span className="text-[10px] sm:text-xs text-muted-foreground">{tier.range}</span>
            </Label>
          ))}
        </RadioGroup>
      </div>

      {/* Installation Mode */}
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Installation</Label>
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <Button
            type="button"
            variant={installMode === 'professional' ? 'default' : 'outline'}
            onClick={() => setInstallMode('professional')}
            className="text-xs sm:text-sm min-h-[44px]"
          >
            Professional
          </Button>
          <Button
            type="button"
            variant={installMode === 'diy' ? 'default' : 'outline'}
            onClick={() => setInstallMode('diy')}
            className="text-xs sm:text-sm min-h-[44px]"
          >
            DIY (materials only)
          </Button>
        </div>
      </div>

      {/* ZIP Code */}
      <div className="space-y-1">
        <Label htmlFor="zip" className="text-sm">ZIP Code <span className="text-muted-foreground">(optional)</span></Label>
        <Input id="zip" placeholder="e.g. 75201" value={zipCode} onChange={e => setZipCode(e.target.value)} className="max-w-[140px]" maxLength={5} />
        <p className="text-xs text-muted-foreground">
          A ZIP sets the regional labor and disposal rate. Carpeting stairs too?{' '}
          <Link to="/stair-carpet-calculator/" className="text-primary hover:underline">Try the stair calculator</Link>
          {' · '}
          <Link to="/" className="text-primary hover:underline">replacing old carpet?</Link>
        </p>
      </div>
    </div>
  );

  const renderStairsInput = () => (
    <div className="space-y-3 p-4 rounded-lg border border-border bg-secondary/20">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-sm">Number of Steps</Label>
          <Input type="number" value={stairCount} onChange={e => setStairCount(e.target.value)} placeholder="13" min="1" max="50" />
        </div>
        <div className="space-y-1">
          <Label className="text-sm">Stair Type</Label>
          <Select value={stairType} onValueChange={(v) => setStairType(v as typeof stairType)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="straight">Straight</SelectItem>
              <SelectItem value="lshaped">L-Shaped / Turning</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderAdvancedOptions = () => (
    <Accordion type="single" collapsible>
      <AccordionItem value="advanced" className="border-none">
        <AccordionTrigger className="text-sm text-muted-foreground hover:no-underline py-2">
          <span className="flex items-center gap-1"><Settings className="h-3.5 w-3.5" /> Advanced Options</span>
        </AccordionTrigger>
        <AccordionContent className="space-y-4 pt-2">
          {/* Waste */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <Label>Waste Factor</Label>
              <Badge variant="outline">{wastePercentage[0]}%</Badge>
            </div>
            <Slider value={wastePercentage} onValueChange={setWastePercentage} min={5} max={20} step={1} />
          </div>

          {/* Padding */}
          <div className="space-y-1">
            <Label className="text-sm">Padding Type</Label>
            <Select value={paddingType} onValueChange={setPaddingType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.entries(paddingTypes).map(([k, v]) => (
                  <SelectItem key={k} value={k}>{v.name} (${v.price}/sq ft)</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Retailer */}
          <div className="space-y-1">
            <Label className="text-sm">Retailer</Label>
            <Select value={retailer} onValueChange={setRetailer}>
              <SelectTrigger><SelectValue placeholder="Any / National average" /></SelectTrigger>
              <SelectContent>
                {Object.entries(retailerMultipliers).map(([k, v]) => (
                  <SelectItem key={k} value={k}>{v.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Region */}
          <div className="space-y-1">
            <Label className="text-sm">Region</Label>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.entries(regionalMultipliers).map(([k, v]) => (
                  <SelectItem key={k} value={k}>{v.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Checkboxes */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={includeRemoval} onChange={e => setIncludeRemoval(e.target.checked)} className="rounded" />
              Old carpet removal (+$1.50/sq ft)
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={includeFurniture} onChange={e => setIncludeFurniture(e.target.checked)} className="rounded" />
              Furniture moving (+$100)
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={isBasement} onChange={e => setIsBasement(e.target.checked)} className="rounded" />
              Basement installation (+15% moisture protection)
            </label>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  // ─── Results Card ───────────────────────────────────────────

  const renderResults = () => {
    if (!estimate || (estimate.totalSqFt <= 0 && estimate.stairsCost <= 0)) return null;

    const sizeLabel = activeTab === 'single'
      ? `${length}×${width}`
      : `${estimate.totalSqFt.toFixed(0)} sq ft`;

    const zipLabel = zipCode ? ` in ${zipCode}` : '';

    return (
      <Card className="border-primary/30 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg md:text-xl text-center">
            Estimated cost to carpet your {sizeLabel} {activeTab === 'single' ? 'room' : 'home'}{zipLabel}:
          </CardTitle>
          <div className="text-center">
            <span className="text-3xl md:text-4xl font-bold text-primary">
              ${estimate.grandLow.toFixed(0)}–${estimate.grandHigh.toFixed(0)}
            </span>
            <div className="text-sm text-muted-foreground mt-1">
              {installMode === 'professional' ? 'materials + installation' : 'materials only'}
            </div>
          </div>
          <div className="text-center">
            <Badge className="text-base px-4 py-1 bg-primary/10 text-primary border-primary/30">
              Typical: <strong className="ml-1">${estimate.typical.toFixed(0)}</strong>
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Breakdown Tiles */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {estimate.totalSqFt > 0 && (
              <div className="text-center p-3 bg-secondary/30 rounded-lg">
                <div className="text-lg font-bold text-foreground">{estimate.totalSqFt.toFixed(0)} sq ft</div>
                <div className="text-xs text-muted-foreground">{estimate.totalSqYd.toFixed(1)} sq yd</div>
              </div>
            )}
            <div className="text-center p-3 bg-secondary/30 rounded-lg">
              <div className="text-lg font-bold text-foreground">${estimate.carpetLow.toFixed(0)}–${estimate.carpetHigh.toFixed(0)}</div>
              <div className="text-xs text-muted-foreground">Carpet Material</div>
            </div>
            <div className="text-center p-3 bg-secondary/30 rounded-lg">
              <div className="text-lg font-bold text-foreground">${estimate.paddingLow.toFixed(0)}–${estimate.paddingHigh.toFixed(0)}</div>
              <div className="text-xs text-muted-foreground">Padding</div>
            </div>
            {estimate.installLow > 0 && (
              <div className="text-center p-3 bg-secondary/30 rounded-lg">
                <div className="text-lg font-bold text-foreground">${estimate.installLow.toFixed(0)}–${estimate.installHigh.toFixed(0)}</div>
                <div className="text-xs text-muted-foreground">Installation Labor</div>
              </div>
            )}
            {estimate.stairsCost > 0 && (
              <div className="text-center p-3 bg-secondary/30 rounded-lg">
                <div className="text-lg font-bold text-foreground">~${estimate.stairsCost.toFixed(0)}</div>
                <div className="text-xs text-muted-foreground">Stairs ({stairCount} steps)</div>
              </div>
            )}
            {(estimate.removalCost > 0 || estimate.furnitureCost > 0) && (
              <div className="text-center p-3 bg-secondary/30 rounded-lg">
                <div className="text-lg font-bold text-foreground">${(estimate.removalCost + estimate.furnitureCost).toFixed(0)}</div>
                <div className="text-xs text-muted-foreground">Additional Services</div>
              </div>
            )}
          </div>

          {/* Retailer mini-comparison */}
          {estimate.totalSqFt > 0 && (
            <div className="pt-2">
              <p className="text-xs font-semibold text-muted-foreground mb-2">Estimated by retailer for this size:</p>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                {['lowes', 'home-depot', 'costco'].map(ret => {
                  const mul = retailerMultipliers[ret].multiplier;
                  const low = estimate.grandLow * mul / (retailer ? retailerMultipliers[retailer]?.multiplier ?? 1 : 1);
                  const high = estimate.grandHigh * mul / (retailer ? retailerMultipliers[retailer]?.multiplier ?? 1 : 1);
                  return (
                    <div key={ret} className="p-2 rounded border border-border">
                      <div className="font-semibold">{retailerMultipliers[ret].name}</div>
                      <div className="text-muted-foreground">${low.toFixed(0)}–${high.toFixed(0)}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Narrative */}
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            This estimate includes carpet, padding{installMode === 'professional' ? ', and professional installation' : ''} based on typical US prices in 2026. Labor and disposal use the {estimate.regionUsed} rate{estimate.zipApplied ? ` (from ZIP ${zipCode})` : ''}. Actual quotes may vary by brand, store, and subfloor condition.
          </p>

          {preset === 'standard' && (
            <div className="rounded-lg border border-border p-3 space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[44px]">
                <input type="checkbox" checked={compareRetail} onChange={e => setCompareRetail(e.target.checked)} className="rounded" />
                Compare retailer pricing
              </label>
              {compareRetail && lowesEstimate && (
                <div className="grid grid-cols-2 gap-2 text-center text-sm">
                  <div className="rounded-md bg-secondary/30 p-2"><div className="text-muted-foreground text-xs">Standard pricing</div><div className="font-bold">${Math.round(estimate.grandLow).toLocaleString()} – ${Math.round(estimate.grandHigh).toLocaleString()}</div></div>
                  <div className="rounded-md bg-primary/5 p-2"><div className="text-muted-foreground text-xs">Lowe's pricing</div><div className="font-bold text-primary">${Math.round(lowesEstimate.grandLow).toLocaleString()} – ${Math.round(lowesEstimate.grandHigh).toLocaleString()}</div></div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-2 justify-center pt-2">
            <Button variant="outline" size="sm" onClick={downloadPDF}>
              <Download className="h-3.5 w-3.5 mr-1" /> Download PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5 mr-1" /> Print Estimate
            </Button>
            <Button variant="outline" size="sm" onClick={shareLink}>
              {copied ? <Check className="h-3.5 w-3.5 mr-1" /> : <Link2 className="h-3.5 w-3.5 mr-1" />}
              {copied ? 'Link copied' : 'Copy shareable link'}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  // ─── Render ─────────────────────────────────────────────────

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card className="calculator-card">
        <CardHeader className="text-center pb-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Calculator className="h-6 w-6 text-primary" />
            <CardTitle className="text-xl md:text-2xl">{presetMeta.title}</CardTitle>
            {presetMeta.badge && (
              <Badge variant="secondary" className="ml-2 text-[10px] uppercase tracking-wide">{presetMeta.badge}</Badge>
            )}
          </div>
          <CardDescription className="text-sm max-w-2xl mx-auto">
            {presetMeta.description}
          </CardDescription>
          {preset === "compare" && (
            <p className="text-xs text-muted-foreground mt-2">Hardwood equivalent is estimated at ~2.4× the carpet total.</p>
          )}
        </CardHeader>

        <CardContent className="space-y-5">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full grid grid-cols-3 h-auto p-1">
              <TabsTrigger value="single" className="text-[11px] sm:text-sm py-2 px-1 sm:px-3">
                <span className="sm:hidden">1 Room</span>
                <span className="hidden sm:inline">Single Room</span>
              </TabsTrigger>
              <TabsTrigger value="multi" className="text-[11px] sm:text-sm py-2 px-1 sm:px-3">
                <span className="sm:hidden">Multi</span>
                <span className="hidden sm:inline">Multi-Room</span>
              </TabsTrigger>
              <TabsTrigger value="combo" className="text-[11px] sm:text-sm py-2 px-1 sm:px-3">
                <span className="sm:hidden">+ Stairs</span>
                <span className="hidden sm:inline">Room + Stairs</span>
              </TabsTrigger>
            </TabsList>

            {/* ── Tab 1: Single Room ─────────────────── */}
            <TabsContent value="single" className="space-y-4 mt-4">
              {/* Quick presets */}
              <div className="space-y-1">
                <Label className="text-sm">Quick Room Sizes</Label>
                <div className="flex flex-wrap gap-2">
                  {quickPresets.map(p => (
                    <Button key={p.label} variant="outline" size="sm" className="text-xs"
                      onClick={() => { setLength(p.l.toString()); setWidth(p.w.toString()); }}>
                      {p.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Dimensions */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="single-l" className="text-sm">Length (ft)</Label>
                  <Input id="single-l" type="number" value={length} onChange={e => setLength(e.target.value)} placeholder="12" />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="single-w" className="text-sm">Width (ft)</Label>
                  <Input id="single-w" type="number" value={width} onChange={e => setWidth(e.target.value)} placeholder="12" />
                </div>
              </div>

              {/* Include stairs toggle */}
              <label className="flex items-center gap-2 text-sm cursor-pointer font-medium">
                <input type="checkbox" checked={includeStairs} onChange={e => setIncludeStairs(e.target.checked)} className="rounded" />
                Include stairs?
              </label>
              {includeStairs && renderStairsInput()}

              {renderQualityAndInstall()}
              {renderAdvancedOptions()}
            </TabsContent>

            {/* ── Tab 2: Multiple Rooms ──────────────── */}
            <TabsContent value="multi" className="space-y-4 mt-4">
              {rooms.map((room, i) => (
                <div key={i} className="p-3 rounded-lg border border-border/50 bg-secondary/10 space-y-2">
                  <div className="flex items-center gap-2">
                    <Input value={room.name} onChange={e => updateRoom(i, 'name', e.target.value)} className="text-sm flex-1" placeholder="Room name" />
                    <Button variant="ghost" size="icon" onClick={() => removeRoom(i)} disabled={rooms.length <= 1} className="h-9 w-9 shrink-0">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Length (ft)</Label>
                      <Input type="number" value={room.length} onChange={e => updateRoom(i, 'length', e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Width (ft)</Label>
                      <Input type="number" value={room.width} onChange={e => updateRoom(i, 'width', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addRoom} className="w-full">
                <Plus className="h-4 w-4 mr-1" /> Add Room
              </Button>

              {renderQualityAndInstall()}
              {renderAdvancedOptions()}
            </TabsContent>

            {/* ── Tab 3: Rooms + Stairs ──────────────── */}
            <TabsContent value="combo" className="space-y-4 mt-4">
              {rooms.map((room, i) => (
                <div key={i} className="p-3 rounded-lg border border-border/50 bg-secondary/10 space-y-2">
                  <div className="flex items-center gap-2">
                    <Input value={room.name} onChange={e => updateRoom(i, 'name', e.target.value)} className="text-sm flex-1" placeholder="Room name" />
                    <Button variant="ghost" size="icon" onClick={() => removeRoom(i)} disabled={rooms.length <= 1} className="h-9 w-9 shrink-0">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Length (ft)</Label>
                      <Input type="number" value={room.length} onChange={e => updateRoom(i, 'length', e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Width (ft)</Label>
                      <Input type="number" value={room.width} onChange={e => updateRoom(i, 'width', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addRoom} className="w-full">
                <Plus className="h-4 w-4 mr-1" /> Add Room
              </Button>

              <Separator />
              <Label className="text-sm font-semibold">Stairs</Label>
              {renderStairsInput()}

              {renderQualityAndInstall()}
              {renderAdvancedOptions()}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Results */}
      {renderResults()}

      {/* Compare preset: show hardwood equivalent side-by-side */}
      {preset === "compare" && estimate && estimate.totalSqFt > 0 && (
        <Card className="border-primary/20">
          <CardContent className="pt-6 grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Carpet installed</div>
              <div className="text-2xl font-bold text-primary">${estimate.grandLow.toFixed(0)}–${estimate.grandHigh.toFixed(0)}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Hardwood installed (est.)</div>
              <div className="text-2xl font-bold">${(estimate.grandLow * HARDWOOD_MULT).toFixed(0)}–${(estimate.grandHigh * HARDWOOD_MULT).toFixed(0)}</div>
            </div>
          </CardContent>
        </Card>
      )}

      {preset === "promo99" && (
        <p className="text-xs text-muted-foreground text-center">$99 install labor is a Lowe's / Home Depot promo — carpet, pad, stairs and removal are billed separately. Runs 4–6× per year around Memorial Day, July 4th, Labor Day and Black Friday.</p>
      )}
      {preset === "deal399" && (
        <p className="text-xs text-muted-foreground text-center">$399 covers install labor for 3 rooms up to 360 sq ft with builder-grade carpet + 6 lb pad. Stairs, hallways and rooms &gt; 120 sq ft each are upcharged.</p>
      )}

      {/* Secondary tools bridge */}
      <div className="flex flex-wrap justify-center gap-4 text-sm pt-2">
        <Link to="/stair-carpet-calculator/" className="text-primary hover:underline flex items-center gap-1">
          <ChevronRight className="h-3.5 w-3.5" /> Need stairs only?
        </Link>
        <Link to="/cost-to-carpet-a-whole-house/" className="text-primary hover:underline flex items-center gap-1">
          <ChevronRight className="h-3.5 w-3.5" /> Whole-house estimate
        </Link>
        <Link to="/lowes-vs-home-depot-carpet-installation/" className="text-primary hover:underline flex items-center gap-1">
          <ChevronRight className="h-3.5 w-3.5" /> Compare retailers
        </Link>
        <a href="#faq" className="text-primary hover:underline flex items-center gap-1">
          <ChevronRight className="h-3.5 w-3.5" /> How this estimate is calculated
        </a>
      </div>
    </div>
  );
};
