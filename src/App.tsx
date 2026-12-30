import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { CookieConsent } from "./components/CookieConsent";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import {
  StairsPage, RoomSizePage, ReplacementPage,
  LowesVsHomeDepotPage, LowesPage, CostPerSqFtPage, CheapInstallPage, 
  WholeHousePage, MultiRoomPage, RetailersPage, FaqPage,
  CommercialPage, CarpetVsHardwoodPage, PaddingPage,
} from "./pages/seo";
import { AboutPage, ContactPage, PrivacyPage, TermsPage, EditorialPage, MethodologyPage } from "./pages/policy";
import { getRoute, LEGACY_SLUG_MAP } from "./lib/routes";

const queryClient = new QueryClient();

const HASH_REDIRECTS: Record<string, string> = {
  "#calculator": "/",
  "#stair-carpet-calculator": "/stair-carpet-calculator/",
  "#multi-room": "/multi-room-carpet-calculator/",
  "#comparison-tool": "/lowes-vs-home-depot-carpet-installation/",
  "#retailers": "/best-carpet-retailers-compared/",
  "#faq": "/carpet-cost-and-installation-faq/",
};

// In-app safety net for old slugs (vercel.json handles hard navigations with 308).
const SlugRedirector = () => {
  const location = useLocation();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && HASH_REDIRECTS[hash]) {
      window.history.replaceState(null, "", HASH_REDIRECTS[hash]);
      window.dispatchEvent(new PopStateEvent("popstate"));
      return;
    }
    const target = LEGACY_SLUG_MAP[location.pathname];
    if (target) {
      window.history.replaceState(null, "", target);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  }, [location.pathname]);
  return null;
};

// Reset scroll to top on every route change so pages don't open mid-scroll (near footer).
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); }, [pathname]);
  return null;
};

const legacyRedirect = (to: string) => <Navigate to={to} replace />;

export const AppRoutes = () => (
  <>
    <ScrollToTop />
    <CookieConsent />
    <SlugRedirector />
    <Routes>
      <Route path="/" element={<Index />} />

      {/* New keyword-rich slugs */}
      <Route path="/carpet-installation-cost-calculator" element={legacyRedirect("/")} />
      <Route path="/carpet-installation-cost-calculator/" element={legacyRedirect("/")} />
      <Route path="/stair-carpet-calculator" element={<StairsPage />} />
      <Route path="/stair-carpet-calculator/" element={<StairsPage />} />
      <Route path="/multi-room-carpet-calculator" element={<MultiRoomPage />} />
      <Route path="/multi-room-carpet-calculator/" element={<MultiRoomPage />} />
      <Route path="/cost-to-carpet-a-whole-house" element={<WholeHousePage />} />
      <Route path="/cost-to-carpet-a-whole-house/" element={<WholeHousePage />} />
      <Route path="/lowes-vs-home-depot-carpet-installation" element={<LowesVsHomeDepotPage />} />
      <Route path="/lowes-vs-home-depot-carpet-installation/" element={<LowesVsHomeDepotPage />} />
      <Route path="/lowes-carpet-installation-cost-calculator" element={<LowesPage />} />
      <Route path="/lowes-carpet-installation-cost-calculator/" element={<LowesPage />} />
      <Route path="/carpet-installation-cost-per-square-foot" element={<CostPerSqFtPage />} />
      <Route path="/carpet-installation-cost-per-square-foot/" element={<CostPerSqFtPage />} />
      <Route path="/carpet-installation-cost-per-square-foot-2026" element={legacyRedirect("/carpet-installation-cost-per-square-foot/")} />
      <Route path="/carpet-installation-cost-per-square-foot-2026/" element={legacyRedirect("/carpet-installation-cost-per-square-foot/")} />
      <Route path="/99-dollar-carpet-installation-near-me" element={<CheapInstallPage />} />
      <Route path="/99-dollar-carpet-installation-near-me/" element={<CheapInstallPage />} />
      <Route path="/3-rooms-of-carpet-for-399-deals" element={legacyRedirect("/best-carpet-retailers-compared/")} />
      <Route path="/3-rooms-of-carpet-for-399-deals/" element={legacyRedirect("/best-carpet-retailers-compared/")} />
      <Route path="/carpet-replacement-cost-calculator" element={legacyRedirect("/carpet-replacement-cost/")} />
      <Route path="/carpet-replacement-cost-calculator/" element={legacyRedirect("/carpet-replacement-cost/")} />
      <Route path="/best-carpet-retailers-compared" element={<RetailersPage />} />
      <Route path="/best-carpet-retailers-compared/" element={<RetailersPage />} />
      <Route path="/carpet-replacement-cost" element={<ReplacementPage />} />
      <Route path="/carpet-replacement-cost/" element={<ReplacementPage />} />
      <Route path="/carpet-cost-by-room-size" element={<RoomSizePage />} />
      <Route path="/carpet-cost-by-room-size/" element={<RoomSizePage />} />
      <Route path="/carpet-cost-and-installation-faq" element={<FaqPage />} />
      <Route path="/carpet-cost-and-installation-faq/" element={<FaqPage />} />

      {/* Newly added keyword pages (no year in slug) */}
      <Route path="/commercial-carpet-installation-cost" element={<CommercialPage />} />
      <Route path="/commercial-carpet-installation-cost/" element={<CommercialPage />} />
      <Route path="/carpet-vs-hardwood-flooring-cost" element={<CarpetVsHardwoodPage />} />
      <Route path="/carpet-vs-hardwood-flooring-cost/" element={<CarpetVsHardwoodPage />} />
      <Route path="/carpet-padding-cost-guide" element={<PaddingPage />} />
      <Route path="/carpet-padding-cost-guide/" element={<PaddingPage />} />

      <Route path="/10x12-room-carpet-cost" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/10x12-room-carpet-cost/" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/12x12-room-carpet-cost" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/12x12-room-carpet-cost/" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/15x15-room-carpet-cost" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/15x15-room-carpet-cost/" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/20x20-room-carpet-cost" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/20x20-room-carpet-cost/" element={legacyRedirect("/carpet-cost-by-room-size/")} />

      {/* Legacy slug 301-style client redirects (vercel.json handles edge 308) */}
      <Route path="/calculator" element={legacyRedirect("/")} />
      <Route path="/calculator/" element={legacyRedirect("/")} />
      <Route path="/stairs" element={legacyRedirect("/stair-carpet-calculator/")} />
      <Route path="/stairs/" element={legacyRedirect("/stair-carpet-calculator/")} />
      <Route path="/multi-room" element={legacyRedirect("/multi-room-carpet-calculator/")} />
      <Route path="/multi-room/" element={legacyRedirect("/multi-room-carpet-calculator/")} />
      <Route path="/whole-house" element={legacyRedirect("/cost-to-carpet-a-whole-house/")} />
      <Route path="/whole-house/" element={legacyRedirect("/cost-to-carpet-a-whole-house/")} />
      <Route path="/lowes-vs-home-depot" element={legacyRedirect("/lowes-vs-home-depot-carpet-installation/")} />
      <Route path="/lowes-vs-home-depot/" element={legacyRedirect("/lowes-vs-home-depot-carpet-installation/")} />
      <Route path="/lowes-carpet-installation" element={legacyRedirect("/lowes-carpet-installation-cost-calculator/")} />
      <Route path="/lowes-carpet-installation/" element={legacyRedirect("/lowes-carpet-installation-cost-calculator/")} />
      <Route path="/installation-cost-per-sq-ft" element={legacyRedirect("/carpet-installation-cost-per-square-foot/")} />
      <Route path="/installation-cost-per-sq-ft/" element={legacyRedirect("/carpet-installation-cost-per-square-foot/")} />
      <Route path="/cheap-carpet-installation" element={legacyRedirect("/99-dollar-carpet-installation-near-me/")} />
      <Route path="/cheap-carpet-installation/" element={legacyRedirect("/99-dollar-carpet-installation-near-me/")} />
      <Route path="/3-rooms-carpet-399" element={legacyRedirect("/best-carpet-retailers-compared/")} />
      <Route path="/3-rooms-carpet-399/" element={legacyRedirect("/best-carpet-retailers-compared/")} />
      <Route path="/replace-carpet-cost" element={legacyRedirect("/")} />
      <Route path="/replace-carpet-cost/" element={legacyRedirect("/")} />
      <Route path="/retailers" element={legacyRedirect("/best-carpet-retailers-compared/")} />
      <Route path="/retailers/" element={legacyRedirect("/best-carpet-retailers-compared/")} />
      <Route path="/faq" element={legacyRedirect("/carpet-cost-and-installation-faq/")} />
      <Route path="/faq/" element={legacyRedirect("/carpet-cost-and-installation-faq/")} />
      <Route path="/10x12-room" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/10x12-room/" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/12x12-room" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/12x12-room/" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/15x15-room" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/15x15-room/" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/20x20-room" element={legacyRedirect("/carpet-cost-by-room-size/")} />
      <Route path="/20x20-room/" element={legacyRedirect("/carpet-cost-by-room-size/")} />

      {/* Policy */}
      <Route path="/about" element={<AboutPage route={getRoute("/about/")} />} />
      <Route path="/about/" element={<AboutPage route={getRoute("/about/")} />} />
      <Route path="/contact" element={<ContactPage route={getRoute("/contact/")} />} />
      <Route path="/contact/" element={<ContactPage route={getRoute("/contact/")} />} />
      <Route path="/privacy-policy" element={legacyRedirect("/privacy/")} />
      <Route path="/privacy-policy/" element={legacyRedirect("/privacy/")} />
      <Route path="/privacy" element={<PrivacyPage route={getRoute("/privacy/")} />} />
      <Route path="/privacy/" element={<PrivacyPage route={getRoute("/privacy/")} />} />
      <Route path="/terms" element={<TermsPage route={getRoute("/terms/")} />} />
      <Route path="/terms/" element={<TermsPage route={getRoute("/terms/")} />} />
      <Route path="/editorial-policy" element={<EditorialPage route={getRoute("/editorial-policy/")} />} />
      <Route path="/editorial-policy/" element={<EditorialPage route={getRoute("/editorial-policy/")} />} />
      <Route path="/how-we-calculate" element={<MethodologyPage route={getRoute("/how-we-calculate/")} />} />
      <Route path="/how-we-calculate/" element={<MethodologyPage route={getRoute("/how-we-calculate/")} />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
