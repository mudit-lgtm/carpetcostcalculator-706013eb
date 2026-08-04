// Summary block — one to two sentences framing what the calculator estimates.
import { Sparkles } from "lucide-react";

export const SummaryBlock = ({ text, heading = "Summary" }: { text?: string; heading?: string }) => {
  if (!text) return null;
  return (
    <section aria-labelledby="summary-heading" className="mt-8 p-5 rounded-xl border border-border bg-secondary/50">
      <h2 id="summary-heading" className="flex items-center gap-2 text-lg font-bold mb-2 text-foreground">
        <Sparkles className="h-4 w-4" aria-hidden="true" /> {heading}
      </h2>
      <p className="text-sm md:text-base leading-relaxed text-foreground/90">{text}</p>
    </section>
  );
};
