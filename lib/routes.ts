import { servicePages } from "./service-pages";
import { servicePath } from "./service-links";

/**
 * Indexable pages for sitemap.xml. Update a date only when that page's content really changes.
 * Sample projects under /work/<slug>/ are left out on purpose: they are noindex until they are real work.
 */
export const indexableRoutes: { path: string; updated: string }[] = [
  { path: "/", updated: "2026-12-16" },
  { path: "/about/", updated: "2026-12-16" },
  { path: "/services/", updated: "2026-12-16" },
  ...servicePages.map((p) => ({ path: servicePath(p.slug), updated: p.updated })),
  { path: "/digital-marketing-agency-pollachi/", updated: "2026-12-16" },
  { path: "/work/", updated: "2026-12-16" },
  { path: "/contact/", updated: "2026-12-16" },
  { path: "/book/", updated: "2026-12-16" },
  { path: "/terms/", updated: "2026-12-10" },
  { path: "/privacy/", updated: "2026-12-16" },
];
