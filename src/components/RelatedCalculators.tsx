import { Link } from "react-router-dom";
import { Calculator, ArrowUpDown, Grid3X3, Home, Store, DollarSign, Repeat, Building2, MapPin, Tag, Percent, Briefcase, Layers, Split } from "lucide-react";
import { ROUTES, RouteMeta } from "@/lib/routes";

const ICON_MAP: Record<string, any> = {
  "/carpet-installation-cost-calculator/": Calculator,
  "/stair-carpet-calculator/": ArrowUpDown,
  "/multi-room-carpet-calculator/": Grid3X3,
  "/cost-to-carpet-a-whole-house/": Home,
  "/lowes-vs-home-depot-carpet-installation/": Store,
  "/lowes-carpet-installation-cost-calculator/": Store,
  "/home-depot-carpet-installation-cost-calculator/": Store,
  "/carpet-installation-cost-per-square-foot/": DollarSign,
  "/carpet-replacement-cost/": Repeat,
  "/carpet-cost-by-room-size/": Grid3X3,
  "/carpet-cost-and-installation-faq/": Calculator,
  "/best-carpet-retailers-compared/": Building2,
  "/carpet-installation-near-me/": MapPin,
  "/3-rooms-of-carpet-for-399-deals/": Tag,
  "/99-dollar-carpet-installation-near-me/": Percent,
  "/commercial-carpet-installation-cost/": Briefcase,
  "/carpet-padding-cost-guide/": Layers,
  "/carpet-vs-hardwood-flooring-cost/": Split,
};

const blurbFor = (r: RouteMeta) =>
  r.aeo?.[0]?.a.split(/[.!?]/)[0]?.slice(0, 120) ?? r.description.slice(0, 110);

const DEFAULT_SLUGS = [
  "/stair-carpet-calculator/", "/multi-room-carpet-calculator/", "/cost-to-carpet-a-whole-house/",
  "/lowes-vs-home-depot-carpet-installation/", "/carpet-installation-cost-per-square-foot/",
];

export const RelatedCalculators = ({ slugs, title = "Specialized carpet calculators" }: { slugs?: string[]; title?: string }) => {
  const list = slugs?.length ? slugs : DEFAULT_SLUGS;
  const items = list.map(s => ROUTES.find(r => r.path === s)).filter(Boolean) as RouteMeta[];
  if (!items.length) return null;
  return (
    <section aria-labelledby="related-heading" className="mt-10">
      <h2 id="related-heading" className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(r => {
          const Icon = ICON_MAP[r.path] ?? Calculator;
          return (
            <div
              key={r.path}
              className="group relative flex flex-col gap-2 p-5 rounded-xl border border-border bg-card hover:border-primary hover:shadow-[var(--shadow-card)] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="flex-none w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-base leading-tight">
                  <Link to={r.path} className="after:absolute after:inset-0 after:content-['']">{r.h1 ?? r.title.split(/[—|]/)[0].trim()}</Link>
                </h3>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{blurbFor(r)}</p>
              <span aria-hidden="true" className="text-sm text-primary font-medium mt-auto group-hover:underline">Open →</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
