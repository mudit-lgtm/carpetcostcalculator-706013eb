import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { computeEstimate, SCENARIOS, HARDWOOD_MULT } from "@/lib/carpet-calc";
import { downloadEstimatePdf } from "@/lib/estimate-pdf";

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

interface Props { scenario: keyof typeof SCENARIOS; }

/**
 * "Results explained" block: a real worked example computed at render time by
 * the SAME computeEstimate() the calculator above calls, so the published
 * numbers can never drift from the tool's output.
 */
export const WorkedExample = ({ scenario }: Props) => {
  const s = SCENARIOS[scenario];
  const [busy, setBusy] = useState(false);
  if (!s) return null;
  const e = computeEstimate(s.input);
  const waste = s.input.wastePercentage ?? 10;

  const handlePdf = async () => {
    setBusy(true);
    try {
      await downloadEstimatePdf(e, {
        heading: "Carpet cost estimate — worked example",
        inputs: [
          s.label,
          `Waste factor: ${waste}%`,
          s.note,
        ],
      }, "carpet-cost-worked-example.pdf");
    } finally { setBusy(false); }
  };

  const rows: { step: string; detail: string; value: string }[] = [];
  if (e.totalSqFt > 0) {
    rows.push({ step: "1. Raw floor area", detail: `${e.totalSqFt.toLocaleString()} sq ft (${e.totalSqYd.toFixed(1)} sq yd)`, value: `${e.totalSqFt.toLocaleString()} sq ft` });
    rows.push({ step: `2. Add ${waste}% waste factor`, detail: `${e.totalSqFt.toLocaleString()} × ${(1 + waste / 100).toFixed(2)} = carpet actually ordered`, value: `${Math.ceil(e.adjSqFt).toLocaleString()} sq ft` });
    rows.push({ step: "3. Carpet material", detail: "ordered sq ft × material rate for the selected quality tier", value: `${money(e.carpetLow)} – ${money(e.carpetHigh)}` });
    rows.push({ step: "4. Padding", detail: "ordered sq ft × pad rate", value: `${money(e.paddingLow)} – ${money(e.paddingHigh)}` });
  }
  if (e.installLow > 0 || e.installHigh > 0) {
    rows.push({ step: "5. Installation labor", detail: e.installLow === e.installHigh ? "flat promotional labor charge" : "ordered sq ft × labor rate × regional factor", value: e.installLow === e.installHigh ? money(e.installLow) : `${money(e.installLow)} – ${money(e.installHigh)}` });
  }
  if (e.stairsCost > 0) rows.push({ step: "6. Stairs", detail: "per-step rate × number of steps", value: money(e.stairsCost) });
  if (e.removalCost > 0) rows.push({ step: "7. Old carpet removal & haul-away", detail: "ordered sq ft × $1.50", value: money(e.removalCost) });
  if (e.furnitureCost > 0) rows.push({ step: "8. Furniture moving", detail: "flat crew charge", value: money(e.furnitureCost) });

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="text-lg">Worked example — how this estimate is calculated</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          <strong className="text-foreground">Inputs:</strong> {s.label}. {s.note}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Step</th>
                <th className="py-2 pr-3 font-semibold">How it is worked out</th>
                <th className="py-2 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.step} className="border-b border-border/60">
                  <td className="py-2 pr-3 whitespace-nowrap">{r.step}</td>
                  <td className="py-2 pr-3 text-muted-foreground">{r.detail}</td>
                  <td className="py-2 text-right font-medium">{r.value}</td>
                </tr>
              ))}
              <tr>
                <td className="py-3 pr-3 font-bold" colSpan={2}>Total estimated cost</td>
                <td className="py-3 text-right font-bold text-primary">{money(e.grandLow)} – {money(e.grandHigh)}</td>
              </tr>
              <tr>
                <td className="pr-3 text-muted-foreground" colSpan={2}>Typical mid-point most homeowners pay</td>
                <td className="text-right font-medium">{money(e.typical)}</td>
              </tr>
              {scenario === "compare" && (
                <tr>
                  <td className="pt-3 pr-3 text-muted-foreground" colSpan={2}>Same room in hardwood ({HARDWOOD_MULT}× carpet)</td>
                  <td className="pt-3 text-right font-medium">{money(e.grandLow * HARDWOOD_MULT)} – {money(e.grandHigh * HARDWOOD_MULT)}</td>
                </tr>
              )}
              {e.totalSqFt > 0 && (
                <tr>
                  <td className="pr-3 text-muted-foreground" colSpan={2}>Installed cost per square foot</td>
                  <td className="text-right font-medium">${(e.grandLow / e.totalSqFt).toFixed(2)} – ${(e.grandHigh / e.totalSqFt).toFixed(2)}/sq ft</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          These figures are generated live by the same calculation function the calculator above uses — change the inputs in the tool and your own numbers follow the identical steps.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="outline" size="sm" onClick={handlePdf} disabled={busy}>
            <Download className="h-3.5 w-3.5 mr-1" /> Download PDF
          </Button>
          <a href="#faq" className="text-sm text-primary hover:underline">
            Questions about this estimate?
          </a>
        </div>
      </CardContent>
    </Card>
  );
};
