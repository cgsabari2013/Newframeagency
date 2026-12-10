import type { Metadata } from "next";
import { site } from "./site";
import { services } from "./services";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | NewFrame Agency`,
      description,
      url,
      siteName: "NewFrame Agency",
      type: "website",
      locale: "en_IN",
      images: [{ url: `${site.url}/og-image.jpg`, width: 1200, height: 630, alt: "NewFrame Agency — From Idea to Impact" }],
    },
    twitter: { card: "summary_large_image", title: `${title} | NewFrame Agency`, description, images: [`${site.url}/og-image.jpg`] },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#organization`,
    name: "NewFrame Agency",
    alternateName: "NEWFRAME AGENCY",
    slogan: "From Idea to Impact.",
    description: site.description,
    url: site.url,
    logo: `${site.url}/brand/logo-full.png`,
    image: `${site.url}/og-image.jpg`,
    telephone: site.phoneDisplay.replace(/\s/g, ""),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: [
      { "@type": "City", name: "Pollachi" },
      { "@type": "City", name: "Coimbatore" },
      { "@type": "Country", name: "India" },
    ],
    knowsAbout: services.map((s) => s.title),
    sameAs: Object.values(site.social).filter(Boolean),
  };
}

export function servicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "NewFrame Agency services",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.description,
        serviceType: s.title,
        url: `${site.url}/services/#${s.slug}`,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: "India",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: s.title,
          itemListElement: s.items.map((it) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: it } })),
        },
      },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
