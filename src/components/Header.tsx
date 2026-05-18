import { Hammer, Calculator, Building2, HelpCircle, Menu, X, ArrowUpDown, Store, Grid3X3, Home as HomeIcon, DollarSign, Repeat } from "lucide-react";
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
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Hammer className="h-6 w-6 text-primary" />
          <div className="text-xl font-bold text-primary">Carpet Cost Calculator</div>
        </Link>

        <nav className="hidden lg:flex items-center gap-3 text-sm">
          {PRIMARY.slice(0, 7).map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-1 transition-colors ${isActive(to) ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary"}`}
            >
              <Icon className="h-4 w-4" />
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
          <div className="absolute top-16 left-0 right-0 bg-background border-b lg:hidden max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col p-4 space-y-1">
              {PRIMARY.map(({ to, label, Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className={`py-3 flex items-center gap-3 border-b border-border/40 ${isActive(to) ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary"}`}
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
