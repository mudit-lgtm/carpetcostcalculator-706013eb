import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES, RouteMeta } from "@/lib/routes";

// Consistent anchor-text contextual interlink strip.
// Renders near the top of every tool page — carpet ↔ stair ↔ commercial ↔ padding ↔ multi-room.
const ANCHORS: Record<string, string> = {
  "/stair-carpet-calculator/": "stair carpet calculator",
  "/commercial-carpet-installation-cost/": "commercial carpet installation cost",
  "/multi-room-carpet-calculator/": "multi-room carpet calculator",
  "/cost-to-carpet-a-whole-house/": "whole-house carpet cost",
  "/carpet-vs-hardwood-flooring-cost/": "carpet vs hardwood cost",
  "/carpet-padding-cost-guide/": "carpet padding cost",
  "/carpet-replacement-cost/": "carpet replacement cost",
  "/carpet-cost-by-room-size/": "carpet cost by room size",
  "/carpet-installation-cost-per-square-foot/": "carpet cost per square foot",
  "/lowes-vs-home-depot-carpet-installation/": "Lowe's vs Home Depot carpet installation",
  "/lowes-carpet-installation-cost-calculator/": "Lowe's carpet install cost",
  "/best-carpet-retailers-compared/": "best carpet retailers",
  "/99-dollar-carpet-installation-near-me/": "$99 carpet installation deals",
  "/carpet-cost-and-installation-faq/": "carpet cost FAQ",
};

export const ContextualLinks = ({ currentPath }: { currentPath: string }) => {
  const current = ROUTES.find(r => r.path === currentPath);
  const picks = (current?.relatedSlugs ?? [])
    .slice(0, 4)
    .filter(p => p !== currentPath)
    .map(p => ROUTES.find(r => r.path === p))
    .filter(Boolean) as RouteMeta[];
  if (!picks.length) return null;
  return (
    <aside aria-label="Related calculators" className="mt-6 rounded-xl border border-border bg-secondary/40 p-4">
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Related tools:</span>{" "}
        {picks.map((r, i) => (
          <span key={r.path}>
            <Link to={r.path} className="text-primary hover:underline font-medium">
              {ANCHORS[r.path] ?? r.h1 ?? r.title}
            </Link>
            {i < picks.length - 1 ? " · " : ""}
          </span>
        ))}
        <ArrowRight className="inline h-3.5 w-3.5 ml-1 text-muted-foreground" />
      </p>
    </aside>
  );
};