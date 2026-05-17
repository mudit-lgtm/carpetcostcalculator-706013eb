import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import {
  CalculatorPage, StairsPage, Room10x12Page, Room12x12Page, Room15x15Page, Room20x20Page,
  LowesVsHomeDepotPage, LowesPage, CostPerSqFtPage, CheapInstallPage, ThreeRooms399Page,
  ReplaceCarpetPage, WholeHousePage, MultiRoomPage, RetailersPage, FaqPage,
} from "./pages/seo";
import { AboutPage, ContactPage, PrivacyPage, TermsPage, EditorialPage } from "./pages/policy";
import { getRoute } from "./lib/routes";

const queryClient = new QueryClient();

const HASH_REDIRECTS: Record<string, string> = {
  "#calculator": "/calculator/",
  "#stair-carpet-calculator": "/stairs/",
  "#multi-room": "/multi-room/",
  "#comparison-tool": "/lowes-vs-home-depot/",
  "#retailers": "/retailers/",
  "#faq": "/faq/",
};

const HashMigrator = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && HASH_REDIRECTS[hash]) {
      navigate(HASH_REDIRECTS[hash], { replace: true });
    }
  }, [navigate]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <HashMigrator />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/calculator/" element={<CalculatorPage />} />
          <Route path="/stairs" element={<StairsPage />} />
          <Route path="/stairs/" element={<StairsPage />} />
          <Route path="/10x12-room" element={<Room10x12Page />} />
          <Route path="/10x12-room/" element={<Room10x12Page />} />
          <Route path="/12x12-room" element={<Room12x12Page />} />
          <Route path="/12x12-room/" element={<Room12x12Page />} />
          <Route path="/15x15-room" element={<Room15x15Page />} />
          <Route path="/15x15-room/" element={<Room15x15Page />} />
          <Route path="/20x20-room" element={<Room20x20Page />} />
          <Route path="/20x20-room/" element={<Room20x20Page />} />
          <Route path="/lowes-vs-home-depot" element={<LowesVsHomeDepotPage />} />
          <Route path="/lowes-vs-home-depot/" element={<LowesVsHomeDepotPage />} />
          <Route path="/lowes-carpet-installation" element={<LowesPage />} />
          <Route path="/lowes-carpet-installation/" element={<LowesPage />} />
          <Route path="/installation-cost-per-sq-ft" element={<CostPerSqFtPage />} />
          <Route path="/installation-cost-per-sq-ft/" element={<CostPerSqFtPage />} />
          <Route path="/cheap-carpet-installation" element={<CheapInstallPage />} />
          <Route path="/cheap-carpet-installation/" element={<CheapInstallPage />} />
          <Route path="/3-rooms-carpet-399" element={<ThreeRooms399Page />} />
          <Route path="/3-rooms-carpet-399/" element={<ThreeRooms399Page />} />
          <Route path="/replace-carpet-cost" element={<ReplaceCarpetPage />} />
          <Route path="/replace-carpet-cost/" element={<ReplaceCarpetPage />} />
          <Route path="/whole-house" element={<WholeHousePage />} />
          <Route path="/whole-house/" element={<WholeHousePage />} />
          <Route path="/multi-room" element={<MultiRoomPage />} />
          <Route path="/multi-room/" element={<MultiRoomPage />} />
          <Route path="/retailers" element={<RetailersPage />} />
          <Route path="/retailers/" element={<RetailersPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/faq/" element={<FaqPage />} />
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
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;