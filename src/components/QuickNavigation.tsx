import { Calculator, ArrowUpDown, Grid3X3, Store, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const navItems = [
  { to: '/carpet-installation-cost-calculator/', label: 'Cost Calculator', icon: Calculator, highlight: true },
  { to: '/stair-carpet-calculator/', label: 'Stair Calculator', icon: ArrowUpDown },
  { to: '/multi-room-carpet-calculator/', label: 'Multi-Room', icon: Grid3X3 },
  { to: '/lowes-vs-home-depot-carpet-installation/', label: 'Price Comparison', icon: Store },
  { to: '/best-carpet-retailers-compared/', label: 'Retailers', icon: Building2 },
];

export const QuickNavigation = () => {
  return (
    <nav className="w-full py-4 px-4 bg-secondary/30 border-y border-border/50">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`
                  inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                  transition-all duration-200 hover:scale-105
                  ${item.highlight 
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                    : 'bg-background border border-border hover:border-primary hover:text-primary'
                  }
                `}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.label.split(' ')[0]}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-1 mt-3 text-xs text-muted-foreground">
          <span>Popular:</span>
          <Link to="/10x12-room-carpet-cost/" className="text-primary hover:underline">10×12 Room</Link>
          <span>•</span>
          <Link to="/12x12-room-carpet-cost/" className="text-primary hover:underline">12×12 Room</Link>
          <span>•</span>
          <Link to="/20x20-room-carpet-cost/" className="text-primary hover:underline">20×20 Room</Link>
          <span>•</span>
          <Link to="/stair-carpet-calculator/" className="text-primary hover:underline">13 Stairs</Link>
          <span>•</span>
          <Link to="/lowes-carpet-installation-cost-calculator/" className="text-primary hover:underline">Lowe's Prices</Link>
        </div>
      </div>
    </nav>
  );
};
