import { Helmet } from "react-helmet-async";
import { SITE } from "../constants/siteConfig";

// Centralised SEO tags: meta, Open Graph, Twitter Card and JSON-LD
// structured data (LocalBusiness + Breadcrumb), so every page gets
// complete, consistent SEO by passing just a title/description.
export default function Seo({
  title = "Construction, Architecture & Civil Engineering Consultancy",
  description = "SHREE SHYAM Construction & Consultancy — trusted engineering, architecture and building consultancy in Seoni Malwa, Madhya Pradesh. 2D/3D drawings, NOC, structure planning & turnkey construction.",
  keywords = "construction consultancy Seoni Malwa, architect Madhya Pradesh, civil engineer Seoni Malwa, building NOC, 3D elevation design, structure planning, home construction consultancy",
  canonical = SITE.url,
  breadcrumbs = [{ name: "Home", path: "/" }],
}) {
  const fullTitle = `${title} | ${SITE.name}`;
  const ogImage = `${SITE.url}/og-image.jpg`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: SITE.name,
    image: ogImage,
    url: SITE.url,
    telephone: SITE.phoneHref.replace("tel:", ""),
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.line1,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.pincode,
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.rating,
      reviewCount: SITE.reviewCount,
    },
    founder: {
      "@type": "Person",
      name: SITE.owner,
      jobTitle: SITE.ownerTitle,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE.url}${crumb.path}`,
    })),
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured data */}
      <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </Helmet>
  );
}
