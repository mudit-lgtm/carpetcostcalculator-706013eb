import { SeoPageShell } from "@/components/SeoPageShell";
import { RouteMeta } from "@/lib/routes";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const Wrap = ({ route, children }: { route: RouteMeta; children: React.ReactNode }) => (
  <SeoPageShell route={route}>
    <h1 className="text-3xl md:text-4xl font-bold">{route.h1}</h1>
    <div className="prose prose-lg max-w-none mt-6 space-y-4 text-foreground/90 leading-relaxed">
      {children}
    </div>
  </SeoPageShell>
);

export const AboutPage = ({ route }: { route: RouteMeta }) => (
  <Wrap route={route}>
    <p>Carpet Cost Calculator is an independent, ad-supported tool that helps US homeowners and contractors estimate the true installed cost of carpeting any room, stairway, or whole house. We have published carpet pricing research and calculators since 2018.</p>
    <h2>Our mission</h2>
    <p>To replace vague "call for a quote" pricing with transparent, source-backed estimates so consumers can negotiate confidently with installers and big-box retailers like Lowe's, Home Depot, Costco and Empire Today.</p>
    <h2>How we research prices</h2>
    <ul className="list-disc pl-6">
      <li>We track published installation rates from Lowe's, Home Depot and Costco quarterly.</li>
      <li>We sample 50+ ZIP-code quotes from independent installers each year.</li>
      <li>Pricing is refreshed in March, July and November to reflect material cost changes.</li>
    </ul>
    <h2>Editorial independence</h2>
    <p>We accept advertising but our calculators and pricing tables are never paid placements. Outbound links to retailers are non-affiliate unless explicitly marked.</p>
  </Wrap>
);

export const ContactPage = ({ route }: { route: RouteMeta }) => (
  <Wrap route={route}>
    <p>Questions, corrections, or partnership inquiries? Email <a className="text-primary underline" href="mailto:hello@carpetcostcalculator.com">hello@carpetcostcalculator.com</a> and we will respond within 2 business days.</p>
    <ContactForm />
    <h2>Pricing correction requests</h2>
    <p>If you see a price on this site that does not match a current retailer quote, please send the retailer name, ZIP code, quoted rate, and date. We re-verify and publish corrections within 7 days.</p>
    <h2>Media & press</h2>
    <p>For interviews, data licensing, or syndicated content please use the same email with subject line "Press".</p>
  </Wrap>
);

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().min(3, "Subject too short").max(150),
  message: z.string().trim().min(10, "Message too short").max(2000),
});
type ContactValues = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });
  const onSubmit = (v: ContactValues) => {
    const body = `From: ${v.name} <${v.email}>\n\n${v.message}`;
    window.location.href = `mailto:hello@carpetcostcalculator.com?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
    toast({ title: "Opening your email client…", description: "If nothing opens, email hello@carpetcostcalculator.com directly." });
    setSent(true);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="not-prose mt-6 space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-display text-lg font-bold">Send us a message</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="c-name">Name</Label>
          <Input id="c-name" maxLength={100} {...register("name")} />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-1">
          <Label htmlFor="c-email">Email</Label>
          <Input id="c-email" type="email" maxLength={255} {...register("email")} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>
      <div className="space-y-1">
        <Label htmlFor="c-subject">Subject</Label>
        <Input id="c-subject" maxLength={150} {...register("subject")} />
        {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
      </div>
      <div className="space-y-1">
        <Label htmlFor="c-message">Message</Label>
        <Textarea id="c-message" rows={5} maxLength={2000} {...register("message")} />
        {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
        {sent ? "Send another" : "Send message"}
      </Button>
      <p className="text-xs text-muted-foreground">Submitting opens your default email app with the message pre-filled. We do not store submissions on our servers.</p>
    </form>
  );
};

export const PrivacyPage = ({ route }: { route: RouteMeta }) => (
  <Wrap route={route}>
    <p><strong>Last updated:</strong> March 2026.</p>
    <p>Carpet Cost Calculator ("we", "us") respects your privacy. This page explains what we collect and how it is used.</p>
    <h2>What we collect</h2>
    <ul className="list-disc pl-6">
      <li><strong>Anonymous analytics</strong> — page views, device type, and aggregate calculator inputs (no personal identifiers).</li>
      <li><strong>Advertising cookies</strong> — Google AdSense may set cookies for personalized ads. You can opt out at <a className="text-primary underline" href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</li>
    </ul>
    <h2>What we do NOT collect</h2>
    <p>We do not store room dimensions, quotes, names, addresses, or any data you enter into the calculator. All math happens in your browser.</p>
    <h2>Third-party services</h2>
    <p>We use Google AdSense for ads and standard web analytics. Each follows its own privacy policy.</p>
    <h2>Your rights (GDPR / CCPA)</h2>
    <p>You may request deletion of any data tied to your IP by emailing <a className="text-primary underline" href="mailto:hello@carpetcostcalculator.com">hello@carpetcostcalculator.com</a>.</p>
  </Wrap>
);

export const TermsPage = ({ route }: { route: RouteMeta }) => (
  <Wrap route={route}>
    <p><strong>Last updated:</strong> March 2026.</p>
    <h2>Estimates are informational only</h2>
    <p>All cost estimates on this site are based on national averages and published retailer pricing. Actual quotes will vary by ZIP code, sub-floor condition, room shape, and installer. Use our numbers as a negotiating baseline, not a binding quote.</p>
    <h2>Use of the site</h2>
    <p>You may use this site for personal and commercial estimating. You may not scrape, republish, or train AI models on our content without written permission.</p>
    <h2>Liability</h2>
    <p>We are not liable for decisions made based on the estimates produced by this calculator. Always confirm pricing with a licensed installer.</p>
    <h2>Changes</h2>
    <p>We may update these terms; the "Last updated" date at the top always reflects the current version.</p>
  </Wrap>
);

export const EditorialPage = ({ route }: { route: RouteMeta }) => (
  <Wrap route={route}>
    <h2>How we write and review content</h2>
    <ol className="list-decimal pl-6">
      <li><strong>Research</strong> — every cost figure is sourced from a published retailer page, a verified installer quote, or government labor data (BLS).</li>
      <li><strong>Drafting</strong> — written by editors with 5+ years in home-improvement publishing.</li>
      <li><strong>Technical review</strong> — reviewed by a carpet installer with NACI or CFI certification before publication.</li>
      <li><strong>Refresh cadence</strong> — every page is re-verified at least every 6 months.</li>
    </ol>
    <h2>Corrections policy</h2>
    <p>We publish corrections within 7 days of verifying an error and label updated facts with an inline edit note. Email <a className="text-primary underline" href="mailto:hello@carpetcostcalculator.com">hello@carpetcostcalculator.com</a> to flag an issue.</p>
    <h2>Affiliate & advertising disclosure</h2>
    <p>We accept display advertising (Google AdSense). Our pricing tables and recommendations are never paid placements. If a future link is an affiliate link, it will be clearly labeled.</p>
  </Wrap>
);
export const MethodologyPage = ({ route }: { route: RouteMeta }) => (
  <Wrap route={route}>
    <p>This page explains exactly how our carpet cost calculator turns your room dimensions into a dollar estimate — the formula, every rate band we apply, and where each number comes from. Nothing here is a black box.</p>

    <h2>The core formula</h2>
    <p>Every calculator variant on this site starts from the same base math:</p>
    <p><strong>Carpet needed (sq ft) = length × width × (1 + waste factor)</strong></p>
    <p><strong>Total = (carpet sq ft × carpet $/sq ft) + (floor sq ft × pad $/sq ft) + (floor sq ft × labor $/sq ft) + optional removal, stairs and furniture-moving line items</strong></p>

    <h2>Waste factor</h2>
    <p>We apply a default <strong>10% waste factor</strong> to carpet material only (not padding, which is cut with far less waste). This covers seam overlap, pattern matching and pull-in during stretching. You can change it in Advanced Options — installers typically use 5% for simple square rooms and 15–20% for patterned carpet or irregular layouts. The 10% default is our own working assumption based on the quotes we collect, not a published industry standard.</p>

    <h2>Carpet material rate bands</h2>
    <ul className="list-disc pl-6">
      <li><strong>Budget (builder-grade polyester/PET):</strong> $1.00–$2.50/sq ft</li>
      <li><strong>Standard (stain-resistant nylon):</strong> $2.50–$5.00/sq ft</li>
      <li><strong>Premium (wool, high face-weight nylon):</strong> $5.00–$9.00/sq ft</li>
    </ul>
    <p>These bands are taken from currently published in-stock and special-order carpet pricing at <a className="text-primary underline" href="https://www.lowes.com/l/floors/carpet" target="_blank" rel="noopener noreferrer">Lowe's</a> and <a className="text-primary underline" href="https://www.homedepot.com/b/Flooring-Carpet/N-5yc1vZaq7m" target="_blank" rel="noopener noreferrer">The Home Depot</a>, re-checked each quarter.</p>

    <h2>Padding rate bands</h2>
    <ul className="list-disc pl-6">
      <li><strong>Standard 6 lb rebond:</strong> $0.30–$0.50/sq ft</li>
      <li><strong>Premium 8 lb rebond (stair-rated):</strong> $0.50–$0.80/sq ft</li>
      <li><strong>Memory foam / moisture-barrier:</strong> $0.80–$1.20/sq ft</li>
    </ul>
    <p>Density and thickness guidance (6 lb minimum for most residential warranties, 7–8 lb for stairs) follows the published cushion guidance of the <a className="text-primary underline" href="https://carpet-rug.org/" target="_blank" rel="noopener noreferrer">Carpet and Rug Institute (CRI)</a>.</p>

    <h2>Labor rate bands</h2>
    <ul className="list-disc pl-6">
      <li><strong>Big-box retail installation:</strong> $0.50–$2.00/sq ft</li>
      <li><strong>Independent installers:</strong> $1.00–$3.50/sq ft</li>
      <li><strong>Commercial glue-down:</strong> $0.50–$1.25/sq ft</li>
      <li><strong>Stairs:</strong> $20–$70 per step (priced per step, never per sq ft)</li>
    </ul>
    <p>Retail labor bands come from the retailers' own published installation pricing. Year-over-year labor movement is checked against wage data for floor-covering installers published by the <a className="text-primary underline" href="https://www.bls.gov/oes/current/oes472041.htm" target="_blank" rel="noopener noreferrer">U.S. Bureau of Labor Statistics (OES 47-2041)</a>. Regional multipliers and the per-step stair bands are our own estimates derived from the installer quotes we sample — they are not drawn from a published source.</p>

    <h2>Optional line items</h2>
    <ul className="list-disc pl-6">
      <li><strong>Old carpet removal &amp; haul-away:</strong> $0.25–$0.50/sq ft plus $50–$150 disposal.</li>
      <li><strong>Furniture moving:</strong> $25–$75 per room.</li>
      <li><strong>Promo presets</strong> (for example the $99 whole-home and $399 three-room pages) substitute a flat labor line in place of the per-sq-ft labor calculation, then add normal material and upgrade costs on top.</li>
    </ul>

    <h2>Why we show a range, not one number</h2>
    <p>Real quotes vary with sub-floor condition, room shape, seam count, stair type and local labor supply. We publish a low-to-high range so you can see where a quote sits rather than being anchored on a single figure. In our own comparisons against collected quotes, real bids usually land inside the range we show; treat it as a negotiating baseline, not a binding quote.</p>

    <h2>What we do not do</h2>
    <p>We do not accept payment to change a rate band, we do not use affiliate-driven pricing, and we do not publish review or rating scores because we do not operate a verified review system.</p>
  </Wrap>
);
