import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE_URL, RouteMeta } from "@/lib/routes";
import { hasPermalinkParams } from "@/lib/permalink";

interface SEOProps {
  route: RouteMeta;
  jsonLd?: object | object[];
}

export const SEO = ({ route, jsonLd }: SEOProps) => {
  const url = `${SITE_URL}${route.path}`;
  const { search } = useLocation();
  // Shareable permalink states (?length=…&width=…) must never be indexed as
  // separate URLs — noindex them and canonicalise back to the clean route.
  const isPermalinkState = hasPermalinkParams(search);
  const ldArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  return (
    <Helmet>
      <title>{route.title}</title>
      <meta name="description" content={route.description} />
      <link rel="canonical" href={url} />
      {isPermalinkState ? <meta name="robots" content="noindex, follow" /> : null}
      <meta property="og:title" content={route.title} />
      <meta property="og:description" content={route.description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${SITE_URL}/carpet-icon.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={route.title} />
      <meta name="twitter:description" content={route.description} />
      <meta name="twitter:image" content={`${SITE_URL}/carpet-icon.png`} />
      {ldArray.map((ld, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(ld)}</script>
      ))}
    </Helmet>
  );
};