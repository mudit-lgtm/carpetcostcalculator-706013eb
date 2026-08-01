import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import {
  CalculatorPage, StairsPage, Room10x12Page, Room12x12Page, Room15x15Page, Room20x20Page,
  LowesVsHomeDepotPage, LowesPage, CostPerSqFtPage, CheapInstallPage, ThreeRooms399Page,
  ReplaceCarpetPage, WholeHousePage, MultiRoomPage, RetailersPage, FaqPage,
  CommercialPage, CarpetVsHardwoodPage, PaddingPage,
} from "./pages/seo";
import { AboutPage, ContactPage, PrivacyPage, TermsPage, EditorialPage, MethodologyPage } from "./pages/policy";
import { getRoute, LEGACY_SLUG_MAP } from "./lib/routes";

const queryClient = new QueryClient();

const HASH_REDIRECTS: Record<string, string> = {
  "#calculator": "/carpet-installation-cost-calculator/",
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

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <SlugRedirector />
        <Routes>
          <Route path="/" element={<Index />} />

          {/* New keyword-rich slugs */}
          <Route path="/carpet-installation-cost-calculator" element={<CalculatorPage />} />
          <Route path="/carpet-installation-cost-calculator/" element={<CalculatorPage />} />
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
          <Route path="/3-rooms-of-carpet-for-399-deals" element={<ThreeRooms399Page />} />
          <Route path="/3-rooms-of-carpet-for-399-deals/" element={<ThreeRooms399Page />} />
          <Route path="/carpet-replacement-cost-calculator" element={<ReplaceCarpetPage />} />
          <Route path="/carpet-replacement-cost-calculator/" element={<ReplaceCarpetPage />} />
          <Route path="/best-carpet-retailers-compared" element={<RetailersPage />} />
          <Route path="/best-carpet-retailers-compared/" element={<RetailersPage />} />
          <Route path="/10x12-room-carpet-cost" element={<Room10x12Page />} />
          <Route path="/10x12-room-carpet-cost/" element={<Room10x12Page />} />
          <Route path="/12x12-room-carpet-cost" element={<Room12x12Page />} />
          <Route path="/12x12-room-carpet-cost/" element={<Room12x12Page />} />
          <Route path="/15x15-room-carpet-cost" element={<Room15x15Page />} />
          <Route path="/15x15-room-carpet-cost/" element={<Room15x15Page />} />
          <Route path="/20x20-room-carpet-cost" element={<Room20x20Page />} />
          <Route path="/20x20-room-carpet-cost/" element={<Room20x20Page />} />
          <Route path="/carpet-cost-and-installation-faq" element={<FaqPage />} />
          <Route path="/carpet-cost-and-installation-faq/" element={<FaqPage />} />

          {/* Newly added keyword pages (no year in slug) */}
          <Route path="/commercial-carpet-installation-cost" element={<CommercialPage />} />
          <Route path="/commercial-carpet-installation-cost/" element={<CommercialPage />} />
          <Route path="/carpet-vs-hardwood-flooring-cost" element={<CarpetVsHardwoodPage />} />
          <Route path="/carpet-vs-hardwood-flooring-cost/" element={<CarpetVsHardwoodPage />} />
          <Route path="/carpet-padding-cost-guide" element={<PaddingPage />} />
          <Route path="/carpet-padding-cost-guide/" element={<PaddingPage />} />

          {/* Legacy slug 301-style client redirects (vercel.json handles edge 308) */}
          <Route path="/calculator" element={legacyRedirect("/carpet-installation-cost-calculator/")} />
          <Route path="/calculator/" element={legacyRedirect("/carpet-installation-cost-calculator/")} />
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
          <Route path="/3-rooms-carpet-399" element={legacyRedirect("/3-rooms-of-carpet-for-399-deals/")} />
          <Route path="/3-rooms-carpet-399/" element={legacyRedirect("/3-rooms-of-carpet-for-399-deals/")} />
          <Route path="/replace-carpet-cost" element={legacyRedirect("/carpet-replacement-cost-calculator/")} />
          <Route path="/replace-carpet-cost/" element={legacyRedirect("/carpet-replacement-cost-calculator/")} />
          <Route path="/retailers" element={legacyRedirect("/best-carpet-retailers-compared/")} />
          <Route path="/retailers/" element={legacyRedirect("/best-carpet-retailers-compared/")} />
          <Route path="/faq" element={legacyRedirect("/carpet-cost-and-installation-faq/")} />
          <Route path="/faq/" element={legacyRedirect("/carpet-cost-and-installation-faq/")} />
          <Route path="/10x12-room" element={legacyRedirect("/10x12-room-carpet-cost/")} />
          <Route path="/10x12-room/" element={legacyRedirect("/10x12-room-carpet-cost/")} />
          <Route path="/12x12-room" element={legacyRedirect("/12x12-room-carpet-cost/")} />
          <Route path="/12x12-room/" element={legacyRedirect("/12x12-room-carpet-cost/")} />
          <Route path="/15x15-room" element={legacyRedirect("/15x15-room-carpet-cost/")} />
          <Route path="/15x15-room/" element={legacyRedirect("/15x15-room-carpet-cost/")} />
          <Route path="/20x20-room" element={legacyRedirect("/20x20-room-carpet-cost/")} />
          <Route path="/20x20-room/" element={legacyRedirect("/20x20-room-carpet-cost/")} />

          {/* Policy */}
          <Route path="/about" element={<AboutPage route={getRoute("/about/")} />} />
          <Route path="/about/" element={<AboutPage route={getRoute("/about/")} />} />
          <Route path="/contact" element={<ContactPage route={getRoute("/contact/")} />} />
          <Route path="/contact/" element={<ContactPage route={getRoute("/contact/")} />} />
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
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
