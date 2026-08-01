import { Calculator, ArrowUpDown, Building2, Grid3X3, Home, Store, DollarSign, Repeat, ShieldCheck, BadgeCheck, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-border/60 bg-secondary/40 pt-12 pb-6 px-4">
      <div className="container mx-auto">
        {/* Trust strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 pb-8 border-b border-border/60">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm">Independent research</div>
              <div className="text-xs text-muted-foreground">Not affiliated with any retailer or installer.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <BadgeCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm">Verified 2026 pricing</div>
              <div className="text-xs text-muted-foreground">Cross-checked against Lowe's, Home Depot, Costco & 40+ installers.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm">US-wide coverage</div>
              <div className="text-xs text-muted-foreground">Regional labor rates for all 50 states, updated quarterly.</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-8 w-8 rounded-md bg-gradient-primary flex items-center justify-center">
                <Calculator className="h-4 w-4 text-primary-foreground" />
              </div>
              <h3 className="font-display text-base font-bold text-foreground">Carpet Cost Calculator</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Independent 2026 US carpet installation cost research. Free calculators, transparent pricing, editorially reviewed each quarter.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 text-foreground">Calculators</h4>
            <nav className="flex flex-col space-y-2.5">
              <Link to="/carpet-installation-cost-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Calculator className="h-3.5 w-3.5" />Carpet Calculator</Link>
              <Link to="/stair-carpet-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><ArrowUpDown className="h-3.5 w-3.5" />Stair Calculator</Link>
              <Link to="/multi-room-carpet-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Grid3X3 className="h-3.5 w-3.5" />Multi-Room</Link>
              <Link to="/cost-to-carpet-a-whole-house/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Home className="h-3.5 w-3.5" />Whole House</Link>
              <Link to="/carpet-replacement-cost-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Repeat className="h-3.5 w-3.5" />Replacement Cost</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 text-foreground">Compare & Save</h4>
            <nav className="flex flex-col space-y-2.5">
              <Link to="/lowes-vs-home-depot-carpet-installation/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Store className="h-3.5 w-3.5" />Lowe's vs Home Depot</Link>
              <Link to="/lowes-carpet-installation-cost-calculator/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Store className="h-3.5 w-3.5" />Lowe's Install Cost</Link>
              <Link to="/best-carpet-retailers-compared/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><Building2 className="h-3.5 w-3.5" />Best Retailers</Link>
              <Link to="/carpet-installation-cost-per-square-foot/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><DollarSign className="h-3.5 w-3.5" />Cost per Sq Ft</Link>
              <Link to="/99-dollar-carpet-installation-near-me/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><DollarSign className="h-3.5 w-3.5" />$99 Install Deals</Link>
              <Link to="/3-rooms-of-carpet-for-399-deals/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"><DollarSign className="h-3.5 w-3.5" />3 Rooms for $399</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 text-foreground">Company</h4>
            <nav className="flex flex-col space-y-2.5">
              <Link to="/carpet-cost-and-installation-faq/" className="text-sm text-muted-foreground hover:text-primary">FAQ</Link>
              <Link to="/about/" className="text-sm text-muted-foreground hover:text-primary">About Us</Link>
              <Link to="/editorial-policy/" className="text-sm text-muted-foreground hover:text-primary">Editorial Policy</Link>
              <Link to="/how-we-calculate/" className="text-sm text-muted-foreground hover:text-primary">Methodology</Link>
              <Link to="/contact/" className="text-sm text-muted-foreground hover:text-primary">Contact</Link>
              <Link to="/privacy/" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
              <Link to="/terms/" className="text-sm text-muted-foreground hover:text-primary">Terms of Use</Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-border/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>&copy; 2026 Carpet Cost Calculator — Independent US carpet pricing research.</p>
          <p className="text-xs max-w-md md:text-right">Estimates are informational and based on 2026 US national averages. Confirm final pricing with a licensed installer.</p>
        </div>
      </div>
    </footer>
  );
};
