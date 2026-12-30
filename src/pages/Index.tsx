import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SEO } from "@/components/SEO";
import { getRoute } from "@/lib/routes";
import { QuickNavigation } from "@/components/QuickNavigation";
import { WorkedExample } from "@/components/WorkedExample";
import { FlagshipCalculator } from "@/components/FlagshipCalculator";
import { QuickCostReference } from "@/components/QuickCostReference";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { ROUTES } from "@/lib/routes";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const Index = () => {
  const route = getRoute("/");
  return (
    <div className="min-h-screen bg-background">
      <SEO route={route} />
      <Header />
      
      <main>
        <Hero />
        <QuickNavigation />

        {/* FLAGSHIP CALCULATOR — the ONLY calculator on the homepage.
            Specialized tools (stairs, multi-room, comparison, retailers)
            live on their own SEO pages to avoid duplication. */}
        <section id="calculator" className="py-6 px-4">
          <div className="container mx-auto">
            <FlagshipCalculator />
            <WorkedExample scenario="standard" />
          </div>
        </section>

        {/* Quick Cost Reference — SEO content tables */}
        <section className="py-6 px-4 bg-secondary/20">
          <div className="container mx-auto">
            <p className="text-sm text-muted-foreground mb-4">Want the price by carpet tier? See our <Link to="/carpet-installation-cost-per-square-foot/" className="text-primary underline">carpet installation cost per square foot</Link> table. Saw an ad? Check what a <Link to="/99-dollar-carpet-installation-near-me/" className="text-primary underline">$99 carpet installation</Link> really covers, or see <Link to="/stair-carpet-calculator/" className="text-primary underline">how much it costs to carpet 13 stairs</Link>.</p>
            <QuickCostReference />
          </div>
        </section>

        {/* Related calculators — interlinking grid (replaces inline tools) */}
        <section className="py-8 px-4">
          <div className="container mx-auto">
            <RelatedCalculators
              title="All carpet calculators & guides"
              slugs={ROUTES.filter(r => r.category === "calculator" || r.category === "compare" || r.category === "guide").filter(r => r.path !== "/").map(r => r.path)}
            />
          </div>
        </section>

        <FAQ items={route.aeo} heading="How much does carpet cost? Common questions" />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
