import { Calculator, ArrowUpDown, Building2, Grid3X3 } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/lib/routes";

export const Footer = () => {
  return (
    <footer className="border-t bg-secondary/10 py-8 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calculator className="h-6 w-6 text-primary" />
              <h3 className="text-lg font-bold text-primary">
                Carpet Calculator
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Free carpet installation cost calculator providing accurate estimates for materials, labor, and installation since 2018. Updated March 2026.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-semibold mb-3">Calculators</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/calculator/" className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-2">
                <Calculator className="h-4 w-4 text-primary/80" />
                Carpet Calculator
              </Link>
              <Link to="/stairs/" className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-primary/70" />
                Stair Calculator
              </Link>
              <Link to="/multi-room/" className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-2">
                <Grid3X3 className="h-4 w-4 text-primary/60" />
                Multi-Room Calculator
              </Link>
              <Link to="/lowes-vs-home-depot/" className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary/70" />
                Lowe's vs Home Depot
              </Link>
              <Link to="/whole-house/" className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-2">
                <Calculator className="h-4 w-4 text-primary/60" />
                Whole House Cost
              </Link>
              <Link to="/replace-carpet-cost/" className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-2">
                <Calculator className="h-4 w-4 text-primary/60" />
                Replacement Cost
              </Link>
            </nav>
          </div>

          {/* Popular Topics */}
          <div>
            <h4 className="font-semibold mb-3">Popular Topics</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/10x12-room/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">10×12 Room Cost</Link>
              <Link to="/12x12-room/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">12×12 Room Cost</Link>
              <Link to="/15x15-room/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">15×15 Room Cost</Link>
              <Link to="/20x20-room/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">20×20 Room Cost</Link>
              <Link to="/installation-cost-per-sq-ft/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Cost per Sq Ft</Link>
              <Link to="/cheap-carpet-installation/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Cheap Install ($99)</Link>
              <Link to="/3-rooms-carpet-399/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">3 Rooms for $399</Link>
              <Link to="/lowes-carpet-installation/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Lowe's Install Prices</Link>
            </nav>
          </div>

          {/* Retailers - External Links */}
          <div>
            <h4 className="font-semibold mb-3">About & Help</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/retailers/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Compare Retailers</Link>
              <Link to="/faq/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">FAQ</Link>
              <Link to="/about/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">About Us</Link>
              <Link to="/editorial-policy/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Editorial Policy</Link>
              <Link to="/contact/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Contact</Link>
              <Link to="/privacy/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Privacy Policy</Link>
              <Link to="/terms/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Terms of Use</Link>
            </nav>
          </div>
        </div>

        {/* All pages sitemap-style row for max link juice */}
        <div className="border-t pt-4 mb-4">
          <h4 className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">All Pages</h4>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {ROUTES.map(r => (
              <Link key={r.path} to={r.path} className="text-muted-foreground hover:text-primary">
                {r.h1 ?? r.title.split(" — ")[0].split(" |")[0]}
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t pt-6 text-center text-sm text-muted-foreground space-y-1">
          <p>&copy; 2026 Carpet Cost Calculator — Independent US carpet pricing research. Last updated March 2026.</p>
          <p className="text-xs">Estimates are informational and based on national averages. Confirm with a licensed installer before purchase.</p>
        </div>
      </div>
    </footer>
  );
};
