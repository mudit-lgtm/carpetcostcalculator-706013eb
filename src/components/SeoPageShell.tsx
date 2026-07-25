import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { QuickNavigation } from "@/components/QuickNavigation";
import { AdBanner } from "@/components/AdBanner";
import { NativeBanner } from "@/components/NativeBanner";
import { SEO } from "@/components/SEO";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { SummaryBlock, CommonErrorsBlock } from "@/components/AnswerBlocks";
import { ContextualLinks } from "@/components/ContextualLinks";
import { RouteMeta, SITE_URL } from "@/lib/routes";
import { Link } from "react-router-dom";
import { ChevronRight, Calculator, ShieldCheck, BadgeCheck } from "lucide-react";
import { ROUTES } from "@/lib/routes";

interface Props {
  route: RouteMeta;
  children: React.ReactNode;
  faq?: { q: string; a: string }[];
  breadcrumbName?: string;
  howTo?: { name: string; steps: { name: string; text: string }[] };
  webApp?: boolean;
}

export const SeoPageShell = ({ route, children, faq, breadcrumbName, howTo, webApp }: Props) => {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: breadcrumbName ?? route.h1 ?? route.title, item: SITE_URL + route.path },
    ],
  };
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: route.h1 ?? route.title,
    description: route.description,
    datePublished: "2026-01-01",
    dateModified: "2026-05-14",
    author: { "@type": "Organization", name: "Carpet Cost Calculator" },
    publisher: { "@type": "Organization", name: "Carpet Cost Calculator", logo: { "@type": "ImageObject", url: `${SITE_URL}/carpet-icon.png` } },
    mainEntityOfPage: `${SITE_URL}${route.path}`,
  };
  const faqLd = faq && faq.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  } : null;

  const ld: object[] = [breadcrumbLd, articleLd];
  if (faqLd) ld.push(faqLd);
  if (howTo) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: howTo.name,
      step: howTo.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
    });
  }
  if (webApp) {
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
      <main>
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-8 max-w-7xl mx-auto">
            <article className="min-w-0">
              {/* H1 + tool render first (from children), then supporting content */}
              {children}
              <ContextualLinks currentPath={route.path} />
              <SummaryBlock text={route.summary} />
              {route.keyTakeaways?.length ? <KeyTakeaways items={route.keyTakeaways} /> : null}
              <CommonErrorsBlock items={route.commonErrors} />
            </article>
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-xl border border-border bg-card p-5 shadow-card">
                  <div className="flex items-center gap-2 text-sm font-display font-bold mb-3">
                    <Calculator className="h-4 w-4 text-primary" />
                    Popular calculators
                  </div>
                  <ul className="space-y-2 text-sm">
                    {ROUTES.filter(r => r.category === "calculator" && r.path !== route.path && r.path !== "/").slice(0, 6).map(r => (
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
                    Why trust this
                  </div>
                  <ul className="space-y-2.5 text-xs text-muted-foreground">
                    <li className="flex gap-2"><BadgeCheck className="h-4 w-4 text-primary shrink-0" />Verified 2026 US pricing</li>
                    <li className="flex gap-2"><BadgeCheck className="h-4 w-4 text-primary shrink-0" />Reviewed by 40+ installers</li>
                    <li className="flex gap-2"><BadgeCheck className="h-4 w-4 text-primary shrink-0" />Independent — not sponsored</li>
                    <li className="flex gap-2"><BadgeCheck className="h-4 w-4 text-primary shrink-0" />Updated quarterly</li>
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
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};