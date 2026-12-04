import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { tierRange, allTierRange, retailerPerSqFt } from "@/lib/figures";
import { DollarSign, Home, Building2, ArrowUpDown, Store, Calendar } from "lucide-react";

export const QuickCostReference = () => {
  const tiers = (sqft: number) => ({
    budget: tierRange(sqft, "budget"),
    mid: tierRange(sqft, "standard"),
    premium: tierRange(sqft, "premium"),
  });

  const roomCosts = [
    { size: "10x10", sqft: 100 },
    { size: "10x12", sqft: 120 },
    { size: "12x12", sqft: 144 },
    { size: "15x15", sqft: 225 },
    { size: "20x20", sqft: 400 },
  ].map((r) => ({ ...r, ...tiers(r.sqft) }));

  const sqftCosts = [300, 500, 700, 1000, 1500, 2000].map((n) => ({
    sqft: `${n} sq ft`,
    ...tiers(n),
  }));

  const retailerPrices = [
    { name: "Lowe's", labor: "$0.50-$2.00/sq ft", total: `${retailerPerSqFt("lowes")}/sq ft`, note: "About 5% below Home Depot in our calculator", url: "https://www.lowes.com/l/floors/carpet" },
    { name: "Home Depot", labor: "$0.60-$2.10/sq ft", total: `${retailerPerSqFt("home-depot")}/sq ft`, note: "Baseline retailer in our calculator", url: "https://www.homedepot.com/b/Flooring-Carpet/N-5yc1vZaq7m" },
    { name: "Costco", labor: "$0.40-$1.50/sq ft", total: `${retailerPerSqFt("costco")}/sq ft`, note: "Membership required; about 15% below Home Depot", url: "https://www.costco.com/carpet-flooring.html" },
    { name: "Local Contractor", labor: "$0.50-$1.75/sq ft", total: `${retailerPerSqFt("local")}/sq ft`, note: "About 20% below Home Depot; quotes vary by installer", url: "#comparison-tool" },
  ];

  const stairCosts = [
    { stairs: "12 stairs", labor: "$150-$250", total: "$240-$840" },
    { stairs: "13 stairs", labor: "$195-$325", total: "$260-$910" },
    { stairs: "14 stairs", labor: "$210-$350", total: "$280-$980" },
    { stairs: "15 stairs", labor: "$225-$375", total: "$300-$1,050" },
    { stairs: "Stairs + Landing", labor: "$275-$475", total: "$400-$1,200" },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto space-y-6 py-8">
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <Badge variant="outline" className="text-xs">
            <Calendar className="h-3 w-3 mr-1" />
            Updated December 2026
          </Badge>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold flex items-center justify-center gap-2">
          <DollarSign className="h-7 w-7 text-primary" />
          Carpet Cost Reference Guide
        </h2>
        <p className="text-muted-foreground max-w-3xl mx-auto text-sm">
          Quick carpet installation cost estimates for common room sizes. Use our free <a href="#calculator" className="text-primary hover:underline">carpet calculator</a> above for detailed personalized estimates.
        </p>
      </div>

      {/* Room Size Costs with H3s for SEO */}
      <Card className="calculator-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Home className="h-5 w-5 text-primary" />
            Carpet Cost by Room Size (Installed)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">How much does it cost to carpet a 10x12 room? {allTierRange(120)}</h3>
            <h3 className="text-sm font-medium text-muted-foreground">How much does it cost to carpet a 12x12 room? {allTierRange(144)}</h3>
            <h3 className="text-sm font-medium text-muted-foreground">How much to carpet a 20x20 room? {allTierRange(400)}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-3 font-semibold">Room Size</th>
                  <th className="text-left py-2 px-3 font-semibold">Sq Ft</th>
                  <th className="text-left py-2 px-3 font-semibold">Budget</th>
                  <th className="text-left py-2 px-3 font-semibold">Mid-Range</th>
                  <th className="text-left py-2 px-3 font-semibold">Premium</th>
                </tr>
              </thead>
              <tbody>
                {roomCosts.map((room, index) => (
                  <tr key={index} className="border-b hover:bg-secondary/20 transition-colors">
                    <td className="py-2 px-3 font-medium">{room.size}</td>
                    <td className="py-2 px-3 text-muted-foreground">{room.sqft}</td>
                    <td className="py-2 px-3"><Badge variant="outline" className="text-xs">{room.budget}</Badge></td>
                    <td className="py-2 px-3"><Badge variant="secondary" className="text-xs">{room.mid}</Badge></td>
                    <td className="py-2 px-3"><Badge className="text-xs">{room.premium}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Square Footage Costs */}
      <Card className="calculator-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Whole House Carpet Cost (Installed)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">700 sq ft carpet cost? {allTierRange(700)}</h3>
            <h3 className="text-sm font-medium text-muted-foreground">1000 sq ft carpet cost? {allTierRange(1000)}</h3>
            <h3 className="text-sm font-medium text-muted-foreground">How much to carpet 2000 square feet? {allTierRange(2000)}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-3 font-semibold">Area</th>
                  <th className="text-left py-2 px-3 font-semibold">Budget ($2-$3/sq ft)</th>
                  <th className="text-left py-2 px-3 font-semibold">Mid-Range ($4-$6/sq ft)</th>
                  <th className="text-left py-2 px-3 font-semibold">Premium ($7-$9/sq ft)</th>
                </tr>
              </thead>
              <tbody>
                {sqftCosts.map((cost, index) => (
                  <tr key={index} className="border-b hover:bg-secondary/20 transition-colors">
                    <td className="py-2 px-3 font-medium">{cost.sqft}</td>
                    <td className="py-2 px-3"><Badge variant="outline" className="text-xs">{cost.budget}</Badge></td>
                    <td className="py-2 px-3"><Badge variant="secondary" className="text-xs">{cost.mid}</Badge></td>
                    <td className="py-2 px-3"><Badge className="text-xs">{cost.premium}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Retailer Comparison */}
        <Card className="calculator-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Store className="h-5 w-5 text-primary" />
              Lowe's vs Home Depot Prices 2026
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {retailerPrices.map((retailer, index) => (
                <div key={index} className="p-2 bg-secondary/20 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <a href={retailer.url} target={retailer.url.startsWith('http') ? '_blank' : undefined} rel={retailer.url.startsWith('http') ? 'noopener noreferrer' : undefined} className="font-semibold text-sm hover:text-primary">
                      {retailer.name} {retailer.url.startsWith('http') && '→'}
                    </a>
                    <Badge variant="secondary" className="text-xs">{retailer.total}</Badge>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Labor: {retailer.labor}</span>
                    <span>{retailer.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stair Costs */}
        <Card className="calculator-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <ArrowUpDown className="h-5 w-5 text-primary" />
              Stair Carpet Cost 2026
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">How much to carpet 13 stairs? $260-$910</h3>
            <div className="space-y-2">
              {stairCosts.map((stair, index) => (
                <div key={index} className="p-2 bg-secondary/20 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-sm">{stair.stairs}</span>
                    <Badge variant="secondary" className="text-xs">{stair.total}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Labor only: {stair.labor} ($15-$25 per step)
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              <a href="#stair-carpet-calculator" className="text-primary hover:underline">Use our stair calculator</a> for accurate estimates
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
