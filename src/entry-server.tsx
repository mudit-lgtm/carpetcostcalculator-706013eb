// Server-side entry used ONLY at build time by scripts/prerender.ts.
// It renders the real route component (header, article body, footer) to a
// string so crawlers that do not run JavaScript still see the full page,
// including the footer links to the privacy policy, terms, about and contact.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppRoutes } from "./App";

export function render(url: string): string {
  const queryClient = new QueryClient();
  return renderToString(
    <HelmetProvider context={{}}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <StaticRouter location={url}>
            <AppRoutes />
          </StaticRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}
