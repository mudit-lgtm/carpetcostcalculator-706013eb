import { Calculator, Building2, HelpCircle, Menu, X, ArrowUpDown, Store, Grid3X3, Home as HomeIcon, DollarSign, Repeat, ShieldCheck, BadgeCheck } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PRIMARY = [
  { to: "/", label: "Home", Icon: HomeIcon },
  { to: "/carpet-installation-cost-calculator/", label: "Calculator", Icon: Calculator },
  { to: "/stair-carpet-calculator/", label: "Stairs", Icon: ArrowUpDown },
  { to: "/multi-room-carpet-calculator/", label: "Multi-Room", Icon: Grid3X3 },
  { to: "/cost-to-carpet-a-whole-house/", label: "Whole House", Icon: HomeIcon },
  { to: "/lowes-vs-home-depot-carpet-installation/", label: "Lowe's vs HD", Icon: Store },
  { to: "/carpet-installation-cost-per-square-foot-2026/", label: "Cost / sq ft", Icon: DollarSign },
  { to: "/carpet-replacement-cost-calculator/", label: "Replacement", Icon: Repeat },
  { to: "/best-carpet-retailers-compared/", label: "Retailers", Icon: Building2 },
  { to: "/carpet-cost-and-installation-faq/", label: "FAQ", Icon: HelpCircle },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isActive = (to: string) => location.pathname === to || location.pathname === to.replace(/\/$/, "");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      {/* Trust bar */}
      <div className="hidden md:block bg-primary text-primary-foreground text-xs">
        <div className="container mx-auto px-4 h-8 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><BadgeCheck className="h-3.5 w-3.5" />Updated for 2026 US pricing</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" />Independent · No signup · Free</span>
          </div>
          <span className="opacity-80">Reviewed by 40+ US installers</span>
        </div>
      </div>

      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Carpet Cost Calculator home">
          <div className="h-9 w-9 rounded-lg bg-gradient-primary flex items-center justify-center shadow-card">
            <Calculator className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base md:text-lg font-bold text-foreground">Carpet Cost Calculator</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">US · 2026 Pricing</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm">
          {PRIMARY.slice(0, 7).map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              className={`px-3 py-2 rounded-md flex items-center gap-1.5 transition-colors ${isActive(to) ? "bg-primary/10 text-primary font-semibold" : "text-foreground/70 hover:text-primary hover:bg-secondary"}`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
        </nav>

        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-background border-b shadow-lg lg:hidden max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col p-2">
              {PRIMARY.map(({ to, label, Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className={`py-3 px-3 rounded-md flex items-center gap-3 ${isActive(to) ? "bg-primary/10 text-primary font-semibold" : "text-foreground/80 hover:bg-secondary"}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
