import { AeoQA } from "@/lib/routes";

// AEO (Answer Engine Optimization) Q&A block — directly mirrors FAQPage schema
// so voice assistants and AI search (Google AI Overviews, Perplexity, ChatGPT)
// can lift the answers verbatim.
export const AeoBlock = ({ qa, heading = "Quick answers" }: { qa: AeoQA[]; heading?: string }) => (
  <section aria-labelledby="aeo-heading" className="mt-10 p-6 rounded-xl bg-secondary/40 border border-border">
    <h2 id="aeo-heading" className="text-2xl font-bold mb-4">{heading}</h2>
    <dl className="space-y-4">
      {qa.map((item, i) => (
        <div key={i}>
          <dt className="font-semibold text-base">{item.q}</dt>
          <dd className="mt-1 text-sm text-foreground/80 leading-relaxed">{item.a}</dd>
        </div>
      ))}
    </dl>
  </section>
);
