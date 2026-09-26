import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { computeCommercial, commercialTypes } from "@/lib/carpet-calc";

const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export const CommercialCalculator = () => {
  const [sqFt, setSqFt] = useState("2000");
  const [type, setType] = useState<keyof typeof commercialTypes>("tile");
  const [zip, setZip] = useState("");
  const area = parseFloat(sqFt) || 0;
  const e = computeCommercial(area, type, zip);
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="text-xl md:text-2xl">Commercial Carpet Cost Calculator</CardTitle>
        <CardDescription>Professional installation only. Enter total floor area, pick tile or broadloom.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label htmlFor="c-sqft">Total square footage</Label>
            <Input id="c-sqft" type="number" inputMode="numeric" value={sqFt} onChange={ev => setSqFt(ev.target.value)} />
          </div>
          <div className="space-y-1">
            <Label htmlFor="c-zip">ZIP code (optional)</Label>
            <Input id="c-zip" inputMode="numeric" maxLength={5} value={zip} onChange={ev => setZip(ev.target.value.replace(/\D/g, ""))} placeholder="e.g. 60601" />
          </div>
        </div>
        <div className="space-y-1">
          <Label>Carpet type</Label>
          <div className="grid grid-cols-2 gap-2" role="radiogroup">
            {(Object.keys(commercialTypes) as (keyof typeof commercialTypes)[]).map(k => (
              <button key={k} type="button" role="radio" aria-checked={type === k} onClick={() => setType(k)}
                className={`min-h-[44px] rounded-lg border-2 p-2 text-sm font-medium ${type === k ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                {commercialTypes[k].label}
              </button>
            ))}
          </div>
        </div>
        {area > 0 && (
          <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 space-y-2 text-sm">
            <div className="text-center">
              <div className="text-muted-foreground">Estimated installed cost</div>
              <div className="text-3xl font-bold text-primary">{fmt(e.totalLow)} – {fmt(e.totalHigh)}</div>
              <div className="text-muted-foreground">{fmt(e.totalLow / area)}–{fmt(e.totalHigh / area)} per sq ft · {e.region} labor rate</div>
            </div>
            <table className="w-full text-left">
              <tbody>
                <tr><td>Material ({Math.round(e.adjSqFt).toLocaleString()} sq ft incl. overage)</td><td className="text-right">{fmt(e.materialLow)} – {fmt(e.materialHigh)}</td></tr>
                <tr><td>Professional installation</td><td className="text-right">{fmt(e.laborLow)} – {fmt(e.laborHigh)}</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
