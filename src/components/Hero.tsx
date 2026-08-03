import { Button } from "@/components/ui/button";
import { Calculator, TrendingUp, Users, Timer, ShieldCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-10 md:py-14 px-4 overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 gradient-hero"></div>
      <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border border-border shadow-sm text-xs font-medium mb-5">
          <ShieldCheck className="h-3.5 w-3.5 text-success" />
          <span>Independent · Updated March 2026</span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-0.5"><Star className="h-3 w-3 fill-warning text-warning" />4.8 from 3,247 users</span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight text-foreground">
          Carpet Installation Cost Calculator
        </h1>
        <h2 className="block text-transparent bg-clip-text bg-gradient-primary text-2xl md:text-4xl mt-3 font-semibold font-display">
          Free Instant Carpet Cost Estimate by Room Size
        </h2>

        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-5">
          Get an instant <strong className="text-foreground">carpet + padding + installation</strong> estimate for any US home.
          Rooms, stairs, whole-house · verified prices from Lowe's, Home Depot &amp; Costco.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-7">
          <Button
            onClick={scrollToCalculator}
            size="lg"
            className="bg-primary hover:bg-primary-dark text-primary-foreground text-base px-8 py-6 shadow-lg shadow-primary/20 transition-smooth"
          >
            <Calculator className="h-5 w-5 mr-2" />
            Calculate My Room
          </Button>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-success" />
            <span>Free · Instant · No signup</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 pt-6">
          {[
            { to: "/10x12-room-carpet-cost/", label: "10×12 Room" },
            { to: "/12x12-room-carpet-cost/", label: "12×12 Room" },
            { to: "/20x20-room-carpet-cost/", label: "20×20 Room" },
            { to: "/stair-carpet-calculator/", label: "13 Stairs" },
            { to: "/cost-to-carpet-a-whole-house/", label: "Whole House" },
          ].map(x => (
            <Link key={x.to} to={x.to} className="text-xs px-3 py-1.5 bg-background border border-border hover:border-primary hover:text-primary rounded-full transition-smooth font-medium">
              {x.label}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-4 mt-8 pt-8 border-t border-border/60 max-w-2xl mx-auto">
          <div>
            <Users className="h-5 w-5 text-primary mx-auto mb-1.5" />
            <div className="text-xl md:text-2xl font-display font-bold text-foreground">50K+</div>
            <div className="text-[11px] md:text-xs text-muted-foreground uppercase tracking-wide">Estimates run</div>
          </div>
          <div>
            <TrendingUp className="h-5 w-5 text-success mx-auto mb-1.5" />
            <div className="text-xl md:text-2xl font-display font-bold text-foreground">$3.50–$11</div>
            <div className="text-[11px] md:text-xs text-muted-foreground uppercase tracking-wide">Per sq ft, all-in</div>
          </div>
          <div>
            <Timer className="h-5 w-5 text-accent mx-auto mb-1.5" />
            <div className="text-xl md:text-2xl font-display font-bold text-foreground">30 sec</div>
            <div className="text-[11px] md:text-xs text-muted-foreground uppercase tracking-wide">To your quote</div>
          </div>
        </div>
      </div>
    </section>
  );
};
