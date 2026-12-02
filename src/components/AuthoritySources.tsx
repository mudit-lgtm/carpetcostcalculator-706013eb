import { ExternalLink } from "lucide-react";

export interface Source { label: string; url: string; note?: string }

// Outbound authority citations to .gov / industry bodies / major publishers.
// Boosts E-E-A-T and gives Google/AI engines verifiable sources to cross-check.
export const AuthoritySources = ({ sources, heading = "Sources & further reading" }: { sources: Source[]; heading?: string }) => {
  if (!sources?.length) return null;
  return (
    <section aria-labelledby="sources-heading" className="mt-10 p-5 rounded-xl border border-border bg-muted/30">
      <h2 id="sources-heading" className="text-xl font-bold mb-3">{heading}</h2>
      <ul className="space-y-2 text-sm">
        {sources.map((s) => (
          <li key={s.url} className="flex items-start gap-2">
            <ExternalLink className="h-4 w-4 mt-0.5 text-primary flex-none" />
            <span>
              <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="font-medium text-primary hover:underline">{s.label}</a>
              {s.note && <span className="text-muted-foreground"> — {s.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

// Curated source bundles by topic — reused across pages for consistency.
export const SOURCES = {
  general: [
    { label: "HomeAdvisor — Carpet Installation Cost", url: "https://www.homeadvisor.com/cost/flooring/install-carpet/", note: "National cost data from completed pro projects" },
    { label: "Angi — Cost to Install Carpet", url: "https://www.angi.com/articles/how-much-does-carpet-installation-cost.htm", note: "Updated US installation pricing & labor rates" },
    { label: "The Carpet & Rug Institute (CRI)", url: "https://carpet-rug.org/", note: "Industry trade association — fiber, padding, and installation standards" },
    { label: "U.S. Bureau of Labor Statistics — Flooring Installers", url: "https://www.bls.gov/ooh/construction-and-extraction/flooring-installers-and-tile-and-stone-setters.htm", note: "Official US labor wage data for flooring installers" },
  ] as Source[],
  retailer: [
    { label: "Lowe's — Carpet Installation Services", url: "https://www.lowes.com/l/Carpet-Installation-Services.html", note: "Official Lowe's install pricing & warranty" },
    { label: "Home Depot — Carpet Installation", url: "https://www.homedepot.com/services/c/carpet-installation/2cc92c4b6", note: "Official Home Depot install service page" },
    { label: "Consumer Reports — Carpet Buying Guide", url: "https://www.consumerreports.org/cro/carpets-flooring/buying-guide/index.htm", note: "Independent carpet quality & retailer reviews" },
    { label: "Floor Covering Weekly", url: "https://www.floorcoveringweekly.com/", note: "Trade publication for the US flooring industry" },
  ] as Source[],
  stairs: [
    { label: "CRI — Stair Installation Best Practices", url: "https://carpet-rug.org/resources/installation/", note: "Official stair carpeting installation standards" },
    { label: "HomeAdvisor — Stair Carpet Cost", url: "https://www.homeadvisor.com/cost/flooring/install-stair-carpet/", note: "Per-step pricing data nationwide" },
    { label: "This Old House — Carpeting Stairs", url: "https://www.thisoldhouse.com/flooring/21015099/carpeting-stairs", note: "Expert installation walkthrough" },
  ] as Source[],
};