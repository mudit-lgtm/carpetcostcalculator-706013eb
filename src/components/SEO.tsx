import { Helmet } from "react-helmet-async";
import { SITE_URL, RouteMeta } from "@/lib/routes";

interface SEOProps {
  route: RouteMeta;
  jsonLd?: object | object[];
}

export const SEO = ({ route, jsonLd }: SEOProps) => {
  const url = `${SITE_URL}${route.path}`;
  const ldArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  return (
    <Helmet>
      <title>{route.title}</title>
      <meta name="description" content={route.description} />
      <link rel="canonical" href={url} />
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