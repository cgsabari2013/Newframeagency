/**
 * Small index of the dedicated service pages. Client components import this file instead of
 * service-pages.ts, so the full page copy never ends up in the browser's JavaScript.
 */
export type ServiceLink = {
  slug: string;
  /** Short name: breadcrumbs, links and Service schema. */
  name: string;
  /** Which accordion section on /services/ (a slug in lib/services.ts) the page belongs to. */
  parent: string;
};

export const serviceLinks: ServiceLink[] = [
  { slug: "seo", name: "SEO Services", parent: "seo" },
  { slug: "ui-ux-design", name: "UI/UX Design", parent: "website-design-development" },
  { slug: "website-design-development", name: "Website Design & Development", parent: "website-design-development" },
  { slug: "motion-graphics", name: "Motion Graphics", parent: "video-production-motion-graphics" },
  { slug: "video-editing", name: "Video Editing", parent: "video-production-motion-graphics" },
  { slug: "social-media-marketing", name: "Social Media Marketing", parent: "social-media-marketing" },
  { slug: "performance-marketing", name: "Performance Marketing", parent: "performance-marketing" },
  { slug: "branding-creative-design", name: "Branding & Creative Design", parent: "branding-creative-design" },
];

export const servicePath = (slug: string) => `/services/${slug}/`;

/** Best link for an accordion service: its own page if there is one, otherwise its section on /services/. */
export const serviceHref = (slug: string) => (serviceLinks.some((l) => l.slug === slug) ? servicePath(slug) : `/services/#${slug}`);

/** Dedicated pages that belong to an accordion service (for example, Motion Graphics and Video Editing under Video). */
export const pagesForService = (slug: string) => serviceLinks.filter((l) => l.parent === slug);
