import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-10");
  const pages = ["/", "/about/", "/services/", "/work/", "/contact/", "/book/", "/terms/", "/privacy/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : p.length < 12 ? 0.8 : 0.4 })),
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
