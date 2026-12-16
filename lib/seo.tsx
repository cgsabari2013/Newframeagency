import type { Metadata } from "next";
import { site } from "./site";
import { services } from "./services";
import { pagesForService, serviceHref, servicePath } from "./service-links";
import type { ServicePage } from "./service-pages";

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;
const abs = (path: string) => `${site.url}${path}`;

/**
 * Page metadata. Titles get " | NewFrame Agency" appended unless `absoluteTitle` is set.
 * `index: false` keeps a page visible to visitors but asks search engines not to list it.
 */
export function pageMeta({ title, description, path, absoluteTitle = false, index = true }: {
  title: string; description: string; path: string; absoluteTitle?: boolean; index?: boolean;
}): Metadata {
  const url = abs(path);
  const fullTitle = absoluteTitle ? title : `${title} | NewFrame Agency`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: index ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } : { index: false, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "NewFrame Agency",
      type: "website",
      locale: "en_IN",
      images: [{ url: abs("/og-image.jpg"), width: 1200, height: 630, alt: "NewFrame Agency — From Idea to Impact" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [abs("/og-image.jpg")] },
  };
}

/** The single business record. Every other schema block points to it by @id. */
export function organizationJsonLd() {
  const profiles = site.companyProfiles.map((k) => site.social[k]).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: "NewFrame Agency",
    slogan: "From Idea to Impact.",
    description: site.description,
    url: abs("/"),
    logo: { "@type": "ImageObject", url: abs("/brand/logo-full.png"), width: 720, height: 679 },
    image: abs("/og-image.jpg"),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: site.markets.map((m) => ({ "@type": m.type, name: m.name })),
    currenciesAccepted: site.currencies.join(", "),
    knowsAbout: services.map((s) => s.title),
    ...(profiles.length ? { sameAs: profiles } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: abs("/"),
    name: "NewFrame Agency",
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

/** List of services on /services/, pointing to the dedicated page or section for each one. */
export function servicesJsonLd() {
  const items = services.flatMap((s) => {
    const pages = pagesForService(s.slug);
    return pages.length ? pages.map((p) => ({ name: p.name, path: servicePath(p.slug) })) : [{ name: s.title, path: serviceHref(s.slug) }];
  });
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "NewFrame Agency services",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(it.path) })),
  };
}

export function serviceJsonLd(p: ServicePage) {
  const url = abs(servicePath(p.slug));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: p.name,
    serviceType: p.name,
    description: p.metaDescription,
    url,
    provider: { "@id": ORG_ID },
    areaServed: site.markets.map((m) => ({ "@type": m.type, name: m.name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${p.name}: what is included`,
      itemListElement: p.includes.map((it) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: it.t, description: it.d } })),
    },
  };
}

export type Crumb = { name: string; path: string };

/** Must mirror the visible breadcrumb: both are rendered by components/Breadcrumbs.tsx. */
export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
