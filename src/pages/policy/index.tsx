import { SeoPageShell } from "@/components/SeoPageShell";
import { RouteMeta } from "@/lib/routes";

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
    <h2>Pricing correction requests</h2>
    <p>If you see a price on this site that does not match a current retailer quote, please send the retailer name, ZIP code, quoted rate, and date. We re-verify and publish corrections within 7 days.</p>
    <h2>Media & press</h2>
    <p>For interviews, data licensing, or syndicated content please use the same email with subject line "Press".</p>
  </Wrap>
);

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