import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES, RouteMeta } from "@/lib/routes";

// Consistent anchor-text contextual interlink strip.
// Renders near the top of every tool page — carpet ↔ stair ↔ commercial ↔ padding ↔ multi-room.
const ANCHORS: Record<string, string> = {
  "/carpet-installation-cost-calculator/": "carpet installation cost calculator",
  "/stair-carpet-calculator/": "stair carpet calculator",
  "/commercial-carpet-installation-cost/": "commercial carpet installation cost",
  "/multi-room-carpet-calculator/": "multi-room carpet calculator",
  "/cost-to-carpet-a-whole-house/": "whole-house carpet cost",
  "/carpet-vs-hardwood-flooring-cost/": "carpet vs hardwood cost",
  "/carpet-padding-cost-guide/": "carpet padding cost",
  "/carpet-replacement-cost-calculator/": "carpet replacement cost",
  "/carpet-installation-cost-per-square-foot-2026/": "cost per square foot",
  "/lowes-vs-home-depot-carpet-installation/": "Lowe's vs Home Depot",
  "/lowes-carpet-installation-cost-calculator/": "Lowe's carpet install cost",
  "/best-carpet-retailers-compared/": "best carpet retailers",
};

export const ContextualLinks = ({ currentPath }: { currentPath: string }) => {
  const picks = ["/carpet-installation-cost-calculator/", "/stair-carpet-calculator/", "/commercial-carpet-installation-cost/", "/multi-room-carpet-calculator/", "/carpet-padding-cost-guide/"]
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