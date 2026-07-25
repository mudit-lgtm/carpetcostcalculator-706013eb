// AEO answer blocks — Summary (voice/AI overview lift) and CommonErrors
// (people-also-ask style). Both render only when route metadata provides data.
import { Sparkles, AlertTriangle, CheckCircle2 } from "lucide-react";

export const SummaryBlock = ({ text, heading = "In short" }: { text?: string; heading?: string }) => {
  if (!text) return null;
  return (
    <section aria-labelledby="summary-heading" className="mt-6 p-5 rounded-xl border border-accent/30 bg-accent/5">
      <h2 id="summary-heading" className="flex items-center gap-2 text-lg font-bold mb-2 text-accent-foreground">
        <Sparkles className="h-4 w-4" aria-hidden="true" /> {heading}
      </h2>
      <p className="text-sm md:text-base leading-relaxed text-foreground/90">{text}</p>
    </section>
  );
};

export const CommonErrorsBlock = ({ items, heading = "Common mistakes to avoid" }: { items?: { mistake: string; fix: string }[]; heading?: string }) => {
  if (!items?.length) return null;
  return (
    <section aria-labelledby="errors-heading" className="mt-6 p-5 rounded-xl border border-destructive/20 bg-destructive/5">
      <h2 id="errors-heading" className="flex items-center gap-2 text-lg font-bold mb-3 text-destructive">
        <AlertTriangle className="h-4 w-4" aria-hidden="true" /> {heading}
      </h2>
      <ul className="space-y-3">
        {items.map((it, i) => (
          <li key={i} className="text-sm md:text-base">
            <div className="font-semibold">✗ {it.mistake}</div>
            <div className="mt-1 flex items-start gap-2 text-foreground/80">
              <CheckCircle2 className="h-4 w-4 text-primary flex-none mt-0.5" aria-hidden="true" />
              <span>{it.fix}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};