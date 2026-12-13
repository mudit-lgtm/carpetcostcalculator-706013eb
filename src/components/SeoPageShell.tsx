import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { QuickNavigation } from "@/components/QuickNavigation";
import { AdBanner } from "@/components/AdBanner";
import { NativeBanner } from "@/components/NativeBanner";
import { SEO } from "@/components/SEO";
import { SummaryBlock } from "@/components/AnswerBlocks";
import { ContextualLinks } from "@/components/ContextualLinks";
import { RouteMeta, SITE_URL, toolFaq, toolSummary } from "@/lib/routes";
import { Link } from "react-router-dom";
import { ChevronRight, Calculator, ShieldCheck, BadgeCheck } from "lucide-react";
import { ROUTES } from "@/lib/routes";

const BRAND_PAGES = [
  "/lowes-carpet-installation-cost-calculator/",
  "/lowes-vs-home-depot-carpet-installation/",
  "/best-carpet-retailers-compared/",
  "/99-dollar-carpet-installation-near-me/",
];

interface Props {
  route: RouteMeta;
  children: React.ReactNode;
  faq?: { q: string; a: string }[];
  breadcrumbName?: string;
  howTo?: { name: string; steps: { name: string; text: string }[] };
  webApp?: boolean;
}

export const SeoPageShell = ({ route, children, faq: faqProp, breadcrumbName, howTo, webApp }: Props) => {
  // Tool-focused questions only — same filter the prerenderer applies.
  const faq = toolFaq(faqProp);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: breadcrumbName ?? route.h1 ?? route.title, item: SITE_URL + route.path },
    ],
  };
  const faqLd = faq && faq.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  } : null;

  const ld: object[] = [breadcrumbLd];
  if (faqLd) ld.push(faqLd);
  if (howTo) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: howTo.name,
      step: howTo.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
    });
  }
  if (webApp || route.category === "calculator") {
    ld.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: route.h1 ?? route.title,
      url: `${SITE_URL}${route.path}`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <SEO route={route} jsonLd={ld} />
      <Header />
      <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-4 text-sm text-muted-foreground">
        <ol className="flex items-center gap-1 flex-wrap">
          <li><Link to="/" className="hover:text-primary">Home</Link></li>
          <li><ChevronRight className="h-3 w-3 inline" /></li>
          <li className="text-foreground">{breadcrumbName ?? route.h1}</li>
        </ol>
      </nav>
      <div className="container mx-auto px-4 pt-2 text-sm"><Link to="/" className="text-primary hover:underline">← Back to the main carpet cost calculator</Link></div>
      <main>
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-8 max-w-7xl mx-auto">
            <article className="min-w-0">
              {/* H1 + tool render first (from children), then supporting content */}
              {children}
              <ContextualLinks currentPath={route.path} />
              <SummaryBlock text={toolSummary(route.summary)} />
            </article>
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-xl border border-border bg-card p-5 shadow-card">
                  <div className="flex items-center gap-2 text-sm font-display font-bold mb-3">
                    <Calculator className="h-4 w-4 text-primary" />
                    Related guides
                  </div>
                  <ul className="space-y-2 text-sm">
                    {(route.relatedSlugs ?? []).map(sl => ROUTES.find(x => x.path === sl)).filter((r): r is NonNullable<typeof r> => !!r && r.path !== route.path).slice(0, 6).map(r => (
                      <li key={r.path}>
                        <Link to={r.path} className="text-muted-foreground hover:text-primary flex items-start gap-1 leading-snug">
                          <ChevronRight className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                          <span>{r.h1 ?? r.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border bg-primary/5 p-5">
                  <div className="flex items-center gap-2 text-sm font-display font-bold mb-3 text-primary">
                    <ShieldCheck className="h-4 w-4" />
                    How this is calculated
                  </div>
                  <ul className="space-y-2.5 text-xs text-muted-foreground">
                    <li className="flex gap-2"><BadgeCheck className="h-4 w-4 text-primary shrink-0" />Rate bands cross-checked against published price guides</li>
                    <li className="flex gap-2"><BadgeCheck className="h-4 w-4 text-primary shrink-0" />Sources and comparisons on our methodology page</li>
                    <li className="flex gap-2"><BadgeCheck className="h-4 w-4 text-primary shrink-0" />Independent — not sponsored</li>
                    <li className="flex gap-2"><BadgeCheck className="h-4 w-4 text-primary shrink-0" />Formula and rate bands shown on every estimate</li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
        <div className="py-4 hidden md:block"><AdBanner size="728x90" /></div>
        <div className="py-4 md:hidden"><AdBanner size="468x60" /></div>
        <div className="py-4"><NativeBanner /></div>
        <QuickNavigation />
        {BRAND_PAGES.includes(route.path) && (
          <p className="mt-8 text-xs text-muted-foreground border-t border-border/60 pt-4">Carpet Cost Calculator is an independent tool and is not affiliated with, endorsed by, or sponsored by Lowe's or The Home Depot. All brand names are the property of their respective owners. Retailer promotions, warranties and policies change often and vary by store, so treat mentions of them as general guidance and confirm current terms with the retailer. Dollar figures on this site are estimates produced by our calculator's published rate bands, not quotes.</p>
        )}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};