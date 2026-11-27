import { site } from "~/data/site";

interface SeoInput {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

/** Builds the <meta> list for a route: title, description, canonical, Open Graph and Twitter. */
export function seo({ title, description = site.description, path = "/", image = "/img/og.jpg" }: SeoInput = {}) {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.tagline}`;
  const url = `${site.url}${path === "/" ? "" : path}`;
  const img = image.startsWith("http") ? image : `${site.url}${image}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: img },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: img },
  ];
}

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": ["SportsTeam", "Organization"],
  name: site.name,
  alternateName: site.short,
  url: site.url,
  logo: `${site.url}/img/brand/logo-colour.png`,
  sport: "Formula Student",
  foundingDate: String(site.founded),
  email: site.email,
  parentOrganization: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Bombay" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "IIT Bombay, Powai",
    addressLocality: "Mumbai",
    postalCode: "400076",
    addressCountry: "IN",
  },
  sameAs: Object.values(site.socials),
};
