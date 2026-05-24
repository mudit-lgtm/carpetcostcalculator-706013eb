// Reusable long-form content blocks used by every tool page.
// Keeps each SEO page ≥1500 words with consistent formatting:
// short paragraphs, H2/H3 every ~150 words, bullet pointers,
// mobile-scrollable tables, and inline contextual interlinks.
import { Link } from "react-router-dom";
import { ReactNode } from "react";

export const ResponsiveTable = ({ children }: { children: ReactNode }) => (
  <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
    <table className="w-full min-w-[480px] border-collapse text-sm">{children}</table>
  </div>
);

export const Highlight = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-foreground">{children}</strong>
);

export const InstantAnswer = ({ children }: { children: ReactNode }) => (
  <div className="mt-6 p-5 rounded-xl border-l-4 border-primary bg-primary/5">
    <p className="text-base md:text-lg leading-relaxed text-foreground">
      <span className="font-bold text-primary">Quick answer:</span> {children}
    </p>
  </div>
);

export const ProseBlock = ({ children }: { children: ReactNode }) => (
  <div className="mt-8 space-y-5 text-foreground/90 leading-relaxed text-base [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_table]:my-4 [&_th]:text-left [&_th]:p-2 [&_th]:bg-secondary/40 [&_th]:font-semibold [&_td]:p-2 [&_td]:border-b [&_td]:border-border/60 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2">
    {children}
  </div>
);

export const InternalLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="text-primary underline underline-offset-2 hover:no-underline">{children}</Link>
);

export const GeoNote = () => (
  <p className="mt-3 text-xs text-muted-foreground italic">
    Pricing reflects 2026 US national averages. Local rates in <Highlight>California, New York, Massachusetts and Hawaii</Highlight> run 10-25% higher; <Highlight>Texas, Florida, Georgia, Ohio and most of the Midwest</Highlight> run 5-15% lower. Always get 3+ local quotes.
  </p>
);