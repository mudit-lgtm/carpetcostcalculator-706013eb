import { Calculator, ArrowUpDown, Building2, Grid3X3, Home, Store, DollarSign, Repeat } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t bg-secondary/10 py-10 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calculator className="h-6 w-6 text-primary" />
              <h3 className="text-lg font-bold text-primary">Carpet Calculator</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Independent 2026 US carpet installation cost research. Free calculators, transparent pricing, updated quarterly.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Calculators</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/carpet-installation-cost-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Calculator className="h-4 w-4 text-primary/80" />Carpet Calculator</Link>
              <Link to="/stair-carpet-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><ArrowUpDown className="h-4 w-4 text-primary/70" />Stair Calculator</Link>
              <Link to="/multi-room-carpet-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Grid3X3 className="h-4 w-4 text-primary/70" />Multi-Room</Link>
              <Link to="/cost-to-carpet-a-whole-house/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Home className="h-4 w-4 text-primary/70" />Whole House</Link>
              <Link to="/carpet-replacement-cost-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Repeat className="h-4 w-4 text-primary/70" />Replacement Cost</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Compare & Save</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/lowes-vs-home-depot-carpet-installation/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Store className="h-4 w-4 text-primary/70" />Lowe's vs Home Depot</Link>
              <Link to="/lowes-carpet-installation-cost-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Store className="h-4 w-4 text-primary/70" />Lowe's Install Cost</Link>
              <Link to="/best-carpet-retailers-compared/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Building2 className="h-4 w-4 text-primary/70" />Best Retailers</Link>
              <Link to="/carpet-installation-cost-per-square-foot-2026/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><DollarSign className="h-4 w-4 text-primary/70" />Cost per Sq Ft</Link>
              <Link to="/99-dollar-carpet-installation-near-me/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><DollarSign className="h-4 w-4 text-primary/70" />$99 Install Deals</Link>
              <Link to="/3-rooms-of-carpet-for-399-deals/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><DollarSign className="h-4 w-4 text-primary/70" />3 Rooms for $399</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-3">About & Help</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/carpet-cost-and-installation-faq/" className="text-sm text-muted-foreground hover:text-primary">FAQ</Link>
              <Link to="/about/" className="text-sm text-muted-foreground hover:text-primary">About Us</Link>
              <Link to="/editorial-policy/" className="text-sm text-muted-foreground hover:text-primary">Editorial Policy</Link>
              <Link to="/contact/" className="text-sm text-muted-foreground hover:text-primary">Contact</Link>
              <Link to="/privacy/" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
              <Link to="/terms/" className="text-sm text-muted-foreground hover:text-primary">Terms of Use</Link>
            </nav>
          </div>
        </div>

        <div className="border-t pt-6 text-center text-sm text-muted-foreground space-y-1">
          <p>&copy; 2026 Carpet Cost Calculator — Independent US carpet pricing research.</p>
          <p className="text-xs">Estimates are informational and based on 2026 national averages. Confirm with a licensed installer before purchase.</p>
        </div>
      </div>
    </footer>
  );
};
