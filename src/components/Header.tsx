import { Hammer, Calculator, Building2, HelpCircle, Menu, X, ArrowUpDown, Store, Grid3X3, Home as HomeIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/", label: "Home", Icon: HomeIcon },
  { to: "/calculator/", label: "Calculator", Icon: Calculator },
  { to: "/stairs/", label: "Stairs", Icon: ArrowUpDown },
  { to: "/multi-room/", label: "Multi-Room", Icon: Grid3X3 },
  { to: "/lowes-vs-home-depot/", label: "Lowe's vs HD", Icon: Store },
  { to: "/retailers/", label: "Retailers", Icon: Building2 },
  { to: "/faq/", label: "FAQ", Icon: HelpCircle },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Hammer className="h-6 w-6 text-primary" />
          <div className="text-xl font-bold text-primary">
            Carpet Cost Calculator
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          {NAV.map(({ to, label, Icon }) => (
            <Link key={to} to={to} className="text-muted-foreground hover:text-primary transition-smooth flex items-center gap-1 text-sm">
              <Icon className="h-4 w-4 text-primary/80" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-background border-b md:hidden">
            <nav className="flex flex-col p-4 space-y-2">
              {NAV.map(({ to, label, Icon }) => (
                <Link key={to} to={to} className="text-muted-foreground hover:text-primary transition-smooth py-2 flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                  <Icon className="h-4 w-4 text-primary/80" />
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
