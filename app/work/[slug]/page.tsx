import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { Reveal, MaskReveal } from "@/components/ui/Reveal";
import { SplitWords } from "@/components/ui/SplitWords";
import { EnquiryButton } from "@/components/EnquiryButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArrowUpRight, Check, Info } from "lucide-react";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  // Sample concepts stay visible but are not indexed. A project becomes indexable once it has verified results.
  return pageMeta({ title: `${p.title} — Sample Case Study`, description: p.summary, path: `/work/${p.slug}/`, index: Boolean(p.verifiedResults?.length) });
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const blocks = [
    { n: "01", h: "Project Overview", b: p.summary },
    { n: "03", h: "Project Objective", b: p.objective },
    { n: "04", h: "Creative Strategy", b: p.strategy },
    { n: "05", h: "Design Approach", b: p.approach },
  ];

  return (
    <article>
      <header className="relative overflow-hidden pb-14 pt-[128px] md:pt-[160px]">
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_20%,#000_10%,transparent_70%)]" />
        <div className="container relative">
          <Breadcrumbs items={[{ name: "Our Work", path: "/work/" }, { name: p.title, path: `/work/${p.slug}/` }]} />
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-burgundy px-3 py-1 text-[12px] font-bold text-cream">{p.workCategory}</span>
            <span className="rounded-full bg-orange px-3 py-1 text-[12px] font-bold text-charcoal">Sample concept</span>
          </div>
          <h1 className="h-display mt-5 max-w-4xl text-[42px] sm:text-[60px] lg:text-[76px]"><SplitWords text={p.title} /></h1>
          <Reveal delay={0.2}><p className="lead mt-5 max-w-2xl">{p.summary}</p></Reveal>
          <Reveal delay={0.3}>
            <p className="mt-6 flex max-w-2xl items-start gap-2.5 rounded-2xl border border-burgundy/15 bg-white/70 p-4 text-[14px] leading-snug text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-rich" aria-hidden />
              This is a sample case-study template showing how NewFrame presents work. It is not a real client project; real case studies will replace it once published.
            </p>
          </Reveal>
        </div>
      </header>

      <div className="container">
        <div className="relative">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border-[1.5px] border-charcoal bg-orange md:translate-x-5 md:translate-y-5" />
          <MaskReveal className="relative aspect-[16/10] rounded-[28px] border-[1.5px] border-charcoal md:aspect-[16/8]">
            <ProjectVisual kind={p.visual} tone={p.tone} />
          </MaskReveal>
        </div>
      </div>

      <section className="py-20 md:py-28">
        <div className="container grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="card-offset space-y-5 bg-cream-soft p-7">
              <div><dt className="text-[12px] font-bold uppercase tracking-[0.16em] text-burgundy-rich">02 · Client / Industry</dt><dd className="mt-1 font-display text-lg font-bold text-burgundy">Placeholder client<br /><span className="text-[15px] font-medium text-muted">{p.industry}</span></dd></div>
              <div><dt className="text-[12px] font-bold uppercase tracking-[0.16em] text-burgundy-rich">Category</dt><dd className="mt-1 font-semibold text-charcoal">{p.workCategory}</dd></div>
              <div>
                <dt className="text-[12px] font-bold uppercase tracking-[0.16em] text-burgundy-rich">06 · Final Deliverables</dt>
                <dd><ul className="mt-2 space-y-2">{p.deliverables.map((d) => <li key={d} className="flex items-center gap-2.5 text-[15px] text-charcoal"><Check className="h-4 w-4 text-burgundy-rich" aria-hidden />{d}</li>)}</ul></dd>
              </div>
            </dl>
          </aside>
          <div className="space-y-12">
            {blocks.map((b, k) => (
              <Reveal key={b.h} delay={k * 0.05}>
                <section className="border-b border-burgundy/10 pb-12">
                  <span className="font-display text-[13px] font-bold tracking-[0.18em] text-burgundy-rich">{b.n}</span>
                  <h2 className="mt-2 font-display text-[28px] font-extrabold md:text-[34px]">{b.h}</h2>
                  <p className="mt-4 text-[17px] leading-relaxed text-charcoal/80">{b.b}</p>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-sand/60 py-20 md:py-28">
        <div className="container">
          <span className="font-display text-[13px] font-bold tracking-[0.18em] text-burgundy-rich">07</span>
          <h2 className="mt-2 font-display text-[30px] font-extrabold md:text-[40px]">Project Gallery</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3 md:grid-rows-2">
            {[0, 1, 2].map((v) => (
              <MaskReveal key={v} delay={v * 0.12} className={`overflow-hidden rounded-[22px] border-[1.5px] border-charcoal ${v === 0 ? "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto" : "aspect-[4/3]"}`}>
                <ProjectVisual kind={v === 2 ? "social" : p.visual} tone={(["peach", "charcoal", "orange"] as const)[(v + i) % 3]} variant={v} />
              </MaskReveal>
            ))}
          </div>
          <div className="mt-16 rounded-[22px] border-[1.5px] border-dashed border-burgundy/30 bg-white/60 p-8">
            <span className="font-display text-[13px] font-bold tracking-[0.18em] text-burgundy-rich">08</span>
            <h2 className="mt-2 font-display text-[26px] font-extrabold">Results</h2>
            {p.verifiedResults?.length ? (
              <ul className="mt-4 space-y-2">{p.verifiedResults.map((r) => <li key={r} className="flex gap-2.5"><Check className="h-5 w-5 text-burgundy-rich" aria-hidden />{r}</li>)}</ul>
            ) : (
              <p className="mt-3 max-w-2xl text-[16px] text-muted">Results are published only when they are verified with the client. This sample concept has no results to report.</p>
            )}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <span className="font-display text-[13px] font-bold tracking-[0.18em] text-burgundy-rich">09 · Next Project</span>
          <Link href={`/work/${next.slug}/`} data-cursor="view" data-cursor-label="Next" className="group mt-5 grid items-center gap-8 rounded-[28px] border-[1.5px] border-charcoal bg-charcoal p-6 text-cream shadow-offset-orange transition-transform hover:-translate-y-1 md:grid-cols-[1fr_1.1fr] md:p-10">
            <div>
              <span className="text-[14px] font-semibold text-cream/60">{next.workCategory}</span>
              <span className="mt-2 block font-display text-[34px] font-extrabold leading-tight tracking-tight md:text-[52px]">{next.title}</span>
              <span className="mt-6 inline-flex items-center gap-2 font-bold text-orange-glow">View next project <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" aria-hidden /></span>
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-[20px] border-[1.5px] border-cream/20"><ProjectVisual kind={next.visual} tone={next.tone} /></div>
          </Link>
          <div className="mt-14 flex justify-center"><EnquiryButton type="project">Start a Project Like This</EnquiryButton></div>
        </div>
      </section>
    </article>
  );
}
