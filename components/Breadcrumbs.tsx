import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd, JsonLd, type Crumb } from "@/lib/seo";

/** Visible breadcrumb plus matching BreadcrumbList data. Pass every level after Home; the last one is the current page. */
export function Breadcrumbs({ items, className = "" }: { items: Crumb[]; className?: string }) {
  const trail = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[14px] font-semibold">
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-muted" aria-hidden />}
              {last
                ? <span aria-current="page" className="text-muted">{c.name}</span>
                : <Link href={c.path} className="py-1 text-burgundy underline-offset-4 hover:underline hover:decoration-orange hover:decoration-2">{c.name}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
