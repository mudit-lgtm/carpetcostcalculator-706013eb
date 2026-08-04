// Single PDF builder used by BOTH the live calculator results card and the
// worked-example block. Every figure comes from an Estimate produced by
// computeEstimate() — no numbers are re-derived or hand-written here.
import type { Estimate } from "@/lib/carpet-calc";

export interface PdfMeta {
  heading: string;
  /** Human-readable list of the inputs that produced this estimate. */
  inputs: string[];
  note?: string;
}

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

export async function downloadEstimatePdf(estimate: Estimate, meta: PdfMeta, filename = "carpet-cost-estimate.pdf") {
  const { jsPDF } = await import("jspdf");
  const pdf = new jSPDFsafe(jsPDF);
  return pdf.build(estimate, meta, filename);
}

// Tiny wrapper so the layout logic stays in one place.
class jSPDFsafe {
  constructor(private ctor: any) {}
  async build(e: Estimate, meta: PdfMeta, filename: string) {
    const pdf = new this.ctor();
    let y = 22;
    const line = (text: string, size = 11, bold = false) => {
      pdf.setFontSize(size);
      pdf.setFont("helvetica", bold ? "bold" : "normal");
      pdf.text(text, 20, y);
      y += size > 14 ? 10 : 7;
    };

    line(meta.heading, 16, true);
    line(`Generated ${new Date().toLocaleDateString("en-US")} — carpetcostcalc.site`, 9);
    y += 3;

    line("Inputs used", 12, true);
    meta.inputs.filter(Boolean).forEach(i => line(`• ${i}`, 10));
    y += 3;

    line("Line items", 12, true);
    if (e.totalSqFt > 0) {
      line(`Raw floor area: ${e.totalSqFt.toLocaleString()} sq ft (${e.totalSqYd.toFixed(1)} sq yd)`, 10);
      line(`Waste-adjusted area ordered: ${Math.ceil(e.adjSqFt).toLocaleString()} sq ft`, 10);
      line(`Carpet material: ${money(e.carpetLow)} - ${money(e.carpetHigh)}`, 10);
      line(`Padding: ${money(e.paddingLow)} - ${money(e.paddingHigh)}`, 10);
    }
    if (e.installLow > 0 || e.installHigh > 0)
      line(`Installation labor: ${e.installLow === e.installHigh ? money(e.installLow) : `${money(e.installLow)} - ${money(e.installHigh)}`}`, 10);
    if (e.stairsCost > 0) line(`Stairs: ~${money(e.stairsCost)}`, 10);
    if (e.removalCost > 0) line(`Old carpet removal & haul-away: ${money(e.removalCost)}`, 10);
    if (e.furnitureCost > 0) line(`Furniture moving: ${money(e.furnitureCost)}`, 10);
    y += 3;

    line(`TOTAL: ${money(e.grandLow)} - ${money(e.grandHigh)}`, 13, true);
    line(`Typical mid-point: ${money(e.typical)}`, 11);
    line(`Labor/disposal region applied: ${e.regionUsed}${e.zipApplied ? " (from ZIP code)" : " (national default)"}`, 9);
    if (meta.note) line(meta.note, 9);
    line("Estimate only — not a binding quote. Method: carpetcostcalc.site/how-we-calculate/", 8);

    pdf.save(filename);
  }
}
