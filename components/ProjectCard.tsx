import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { ProjectVisual } from "./visuals/ProjectVisual";

export function ProjectCard({ p, category, tall = false, priority = false }: { p: Project; category: string; tall?: boolean; priority?: boolean }) {
  return (
    <article className="group">
      <Link href={`/work/${p.slug}/`} data-cursor="view" data-cursor-label="View" aria-label={`View sample project: ${p.title}`} className="block">
        <div className="relative">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[22px] border-[1.5px] border-charcoal bg-orange transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4" />
          <div className={`relative overflow-hidden rounded-[22px] border-[1.5px] border-charcoal ${tall ? "aspect-[4/4.4]" : "aspect-[4/3]"}`}>
            <ProjectVisual kind={p.visual} tone={p.tone} />
            {priority && null}
          </div>
        </div>
      </Link>
      <div className="mt-7 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-burgundy px-3 py-1 text-[12px] font-bold text-cream">{category}</span>
        <span className="rounded-full border border-burgundy/20 px-3 py-1 text-[12px] font-semibold text-muted">{p.industry.replace("Sample sector: ", "Sample · ")}</span>
      </div>
      <h3 className="mt-3 font-display text-[26px] font-extrabold tracking-tight md:text-[28px]">
        <Link href={`/work/${p.slug}/`} className="transition-colors hover:text-burgundy-rich">{p.title}</Link>
      </h3>
      <p className="mt-2 max-w-lg text-[15.5px] leading-relaxed text-muted">{p.summary}</p>
      <Link href={`/work/${p.slug}/`} className="mt-5 inline-flex h-10 items-center gap-2 rounded-full border-[1.5px] border-charcoal px-4 text-[14px] font-bold text-charcoal transition-all hover:bg-charcoal hover:text-cream">
        View Project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
      </Link>
    </article>
  );
}
