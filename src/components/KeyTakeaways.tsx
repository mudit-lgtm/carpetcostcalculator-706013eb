// Featured-snippet + GEO-friendly bullet summary. Rendered at the top of every
// tool page (via SeoPageShell) when the route provides `keyTakeaways`.
import { CheckCircle2 } from "lucide-react";

export const KeyTakeaways = ({ items, heading = "Key takeaways" }: { items: string[]; heading?: string }) => {
  if (!items?.length) return null;
  return (
    <section aria-labelledby="key-takeaways-heading" className="mt-6 p-5 rounded-xl border border-primary/20 bg-primary/5">
      <h2 id="key-takeaways-heading" className="text-lg font-bold mb-3 text-primary">{heading}</h2>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm md:text-base leading-relaxed">
            <CheckCircle2 className="h-5 w-5 text-primary flex-none mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};