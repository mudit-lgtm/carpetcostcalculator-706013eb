import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HelpCircle, CheckCircle, Calendar } from "lucide-react";
import { toolFaq } from "@/lib/routes";
import { tierRange, allTierRange, perSqFt, perSqFtAll, retailerPerSqFt } from "@/lib/figures";

const faqs = [
  {
    question: "How much does it cost to carpet a 10x12 room?",
    answer: `A 10×12 room (120 sq ft) costs <strong>${tierRange(120)}</strong> installed with standard carpet, padding and labor (about 10% waste included). Budget carpet: ${tierRange(120,"budget")}; premium: ${tierRange(120,"premium")}. Use our <a href='/calculator/' class='text-primary hover:underline'>carpet installation cost calculator</a> — select the 10×12 preset for an instant estimate.`
  },
  {
    question: "How much does it cost to carpet a 12x12 room?",
    answer: `A 12×12 room (144 sq ft) costs <strong>${tierRange(144)}</strong> installed with standard carpet, padding and labor (about 10% waste included). Budget carpet: ${tierRange(144,"budget")}; premium: ${tierRange(144,"premium")}. Enter 12×12 in our <a href='/calculator/' class='text-primary hover:underline'>cost calculator</a> to see a breakdown by carpet quality and retailer. Compare <a href='https://www.lowes.com/l/floors/carpet' target='_blank' rel='noopener noreferrer' class='text-primary hover:underline'>Lowe's</a> and <a href='https://www.homedepot.com/b/Flooring-Carpet/N-5yc1vZaq7m' target='_blank' rel='noopener noreferrer' class='text-primary hover:underline'>Home Depot</a> quotes.`
  },
  {
    question: "How much does it cost to carpet a 15x15 room?",
    answer: `A 15×15 room (225 sq ft) costs <strong>${tierRange(225)}</strong> installed with standard carpet, padding and labor (about 10% waste included). Budget carpet: ${tierRange(225,"budget")}; premium: ${tierRange(225,"premium")}. Use the <a href='/calculator/' class='text-primary hover:underline'>15×15 preset</a> in our calculator for an instant estimate with your preferred quality tier.`
  },
  {
    question: "How much to carpet a 20x20 room?",
    answer: `A 20×20 room (400 sq ft) costs <strong>${tierRange(400)}</strong> installed with standard carpet, padding and labor (about 10% waste included). Budget carpet: ${tierRange(400,"budget")}; premium: ${tierRange(400,"premium")}. Click the 20×20 preset in our <a href='/calculator/' class='text-primary hover:underline'>carpet installation cost calculator</a> for a detailed cost breakdown including padding and labor.`
  },
  {
    question: "How much to carpet a 10x10 room?",
    answer: `A 10×10 room (100 sq ft) costs <strong>${tierRange(100)}</strong> installed with standard carpet, padding and labor (about 10% waste included). Budget carpet: ${tierRange(100,"budget")}; premium: ${tierRange(100,"premium")}. This is one of the most common bedroom sizes. Use our <a href='/calculator/' class='text-primary hover:underline'>calculator</a> with the 10×10 preset for an instant estimate.`
  },
  {
    question: "How much to carpet 13 stairs?",
    answer: "Carpeting 13 stairs costs <strong>$260–$910</strong>, averaging $20–$70 per step. A stair runner costs $400–$1,200, while full coverage costs $500–$1,500. Use the 'Rooms + Stairs' tab in our <a href='/calculator/' class='text-primary hover:underline'>carpet installation cost calculator</a> or the dedicated <a href='#stair-carpet-calculator' class='text-primary hover:underline'>stair carpet calculator</a>."
  },
  {
    question: "How much does 700 sq ft of carpet cost?",
    answer: `700 sq ft of carpet costs <strong>${tierRange(700)}</strong> installed with standard carpet (all quality tiers: ${allTierRange(700)}). This covers approximately 2–3 bedrooms. Use the 'Multiple Rooms' tab in our <a href='/calculator/' class='text-primary hover:underline'>calculator</a> to enter each room separately, or try the <a href='#multi-room' class='text-primary hover:underline'>whole-house estimator</a>.`
  },
  {
    question: "Cost to carpet 1,500 or 2,000 sq ft house?",
    answer: `A 1,500 sq ft house costs <strong>${tierRange(1500)}</strong> and a 2,000 sq ft house costs <strong>${tierRange(2000)}</strong> for standard carpet + padding + installation (all tiers: ${allTierRange(1500)} and ${allTierRange(2000)}). Use the 'Multiple Rooms' tab in our <a href='/calculator/' class='text-primary hover:underline'>carpet installation cost calculator</a> to add each room and get a combined estimate.`
  },
  {
    question: "What is Lowe's carpet installation cost per square foot in 2026?",
    answer: `Lowe's carpet installation costs <strong>$0.50–$2.00 per sq ft</strong> for labor in 2026. In our calculator, total installed cost (carpet + pad + labor) at Lowe's is ${retailerPerSqFt("lowes")}/sq ft for standard carpet. Select 'Lowe's' in the Advanced Options of our <a href='/calculator/' class='text-primary hover:underline'>calculator</a> for retailer-specific pricing, or use our <a href='#comparison-tool' class='text-primary hover:underline'>price comparison tool</a>.`
  },
  {
    question: "Is Lowe's or Home Depot cheaper for carpet installation?",
    answer: "<a href='https://www.lowes.com/l/floors/carpet' target='_blank' rel='noopener noreferrer' class='text-primary hover:underline'>Lowe's</a> charges $0.50–$2.00/sq ft for installation; <a href='https://www.homedepot.com/b/Flooring-Carpet/N-5yc1vZaq7m' target='_blank' rel='noopener noreferrer' class='text-primary hover:underline'>Home Depot</a> charges $0.60–$2.10/sq ft. In our calculator, Costco is modeled about 15% below Home Depot and local contractors about 20% below. Our <a href='/calculator/' class='text-primary hover:underline'>calculator</a> shows retailer-specific estimates side-by-side in the results card."
  },
  {
    question: "How much carpet do I need for a room?",
    answer: "Multiply room length × width in feet. Add 10% for waste and seams. Example: a 12×12 room = 144 sq ft + 14 sq ft waste ≈ 158 sq ft needed. Our <a href='/calculator/' class='text-primary hover:underline'>carpet installation cost calculator</a> handles waste automatically — adjust it under Advanced Options."
  },
  {
    question: "How much does carpet installation cost per square foot?",
    answer: `Professional carpet installation costs <strong>$0.50–$2.00/sq ft</strong> for labor alone in 2026. Total installed cost (carpet + padding + labor) is <strong>${perSqFt("standard")}/sq ft</strong> for standard carpet, and ${perSqFtAll()}/sq ft across budget to premium. Toggle between 'Professional' and 'DIY' in our <a href='/calculator/' class='text-primary hover:underline'>calculator</a> to see the difference.`
  }
];

const quickAnswers = [
  { question: "10×10 room?", answer: tierRange(100) },
  { question: "10×12 room?", answer: tierRange(120) },
  { question: "12×12 room?", answer: tierRange(144) },
  { question: "15×15 room?", answer: tierRange(225) },
  { question: "20×20 room?", answer: tierRange(400) },
  { question: "700 sq ft?", answer: tierRange(700) },
  { question: "1,000 sq ft?", answer: tierRange(1000) },
  { question: "2,000 sq ft?", answer: tierRange(2000) },
  { question: "13 stairs?", answer: "$260-$910" },
  { question: "Labor/sq ft?", answer: "$0.50-$2.00" },
];

export const FAQ = ({ items, heading }: { items?: { q: string; a: string }[]; heading?: string } = {}) => {
  // Tool-relevant questions only (Task 1 trim).
  const list = items?.length ? toolFaq(items).map(i => ({ question: i.q, answer: i.a })) : faqs;
  return (
    <section id="faq" className="w-full max-w-4xl mx-auto space-y-6 py-12 px-4 scroll-mt-24">
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2 mb-2">
          <HelpCircle className="h-6 w-6 text-primary" />
          <h2 className="text-2xl md:text-3xl font-bold">{heading ?? "Carpet Installation Cost FAQ"}</h2>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Badge variant="outline" className="text-xs">
            <Calendar className="h-3 w-3 mr-1" />
            Updated December 2026
          </Badge>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
          Answers to the most common carpet installation cost questions — room sizes, stairs,
          <a href="https://www.lowes.com/l/floors/carpet" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">Lowe's</a> and
          <a href="https://www.homedepot.com/b/Flooring-Carpet/N-5yc1vZaq7m" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">Home Depot</a> pricing.
          All answers link back to our <a href="/" className="text-primary hover:underline">carpet installation cost calculator</a>.
        </p>
      </div>

      {/* Quick Answers Grid */}
      <Card className="calculator-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            Quick Carpet Cost Answers 2026 (Installed)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {quickAnswers.map((item, index) => (
              <a key={index} href="/" className="block p-2 bg-secondary/20 rounded-lg text-center hover:bg-primary/10 transition-all">
                <div className="text-xs font-medium text-foreground mb-1">{item.question}</div>
                <Badge variant="secondary" className="text-xs">{item.answer}</Badge>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="calculator-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-center">Detailed Carpet Installation Cost FAQ</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {list.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-sm md:text-base">
                  <h3 className="font-medium">{faq.question}</h3>
                </AccordionTrigger>
                <AccordionContent>
                  <div 
                    className="text-muted-foreground text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                  />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
};
