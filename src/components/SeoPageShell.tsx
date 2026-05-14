import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { QuickNavigation } from "@/components/QuickNavigation";
import { AdBanner } from "@/components/AdBanner";
import { NativeBanner } from "@/components/NativeBanner";
import { SEO } from "@/components/SEO";
import { RouteMeta, SITE_URL } from "@/lib/routes";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface Props {
  route: RouteMeta;
  children: React.ReactNode;
  faq?: { q: string; a: string }[];
  breadcrumbName?: string;
}

export const SeoPageShell = ({ route, children, faq, breadcrumbName }: Props) => {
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
        <article className="container mx-auto px-4 py-6 max-w-5xl">
          {children}
        </article>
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