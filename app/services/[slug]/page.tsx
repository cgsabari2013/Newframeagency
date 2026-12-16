import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { pageMeta, JsonLd, serviceJsonLd } from "@/lib/seo";
import { getServicePage, servicePages } from "@/lib/service-pages";
import { servicePath } from "@/lib/service-links";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faqs } from "@/components/Faqs";
import { EnquiryButton } from "@/components/EnquiryButton";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { MaskReveal, Reveal } from "@/components/ui/Reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getServicePage((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.metaTitle, description: p.metaDescription, path: servicePath(p.slug), absoluteTitle: true });
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const p = getServicePage((await params).slug);
  if (!p) notFound();
  const related = p.related.map(getServicePage).filter((r) => r !== undefined);

  return (
    <>
      <JsonLd data={serviceJsonLd(p)} />
      <PageHero
        breadcrumb={<Breadcrumbs items={[{ name: "Services", path: "/services/" }, { name: p.name, path: servicePath(p.slug) }]} className="mb-7" />}
        eyebrow={p.name} title={p.h1} highlight={p.highlight} text={p.intro}
        aside={
          <Reveal delay={0.2} className="relative mx-auto w-full max-w-[520px]">
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] border-[1.5px] border-charcoal bg-orange" />
            <MaskReveal className="relative aspect-[4/3] rounded-[28px] border-[1.5px] border-charcoal">
              <ProjectVisual kind={p.visual} tone={p.tone} label={false} />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-burgundy">Illustration</span>
            </MaskReveal>
          </Reveal>
        }
      >
        <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-3">
          <EnquiryButton type="service" service={p.enquiryService}>Get a Quote</EnquiryButton>
          <EnquiryButton type="booking" service={p.enquiryService} variant="secondary">Book a 1-to-1 Session</EnquiryButton>
        </Reveal>
      </PageHero>

      <section className="border-y-[1.5px] border-charcoal bg-cream-soft py-20 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="font-display text-[30px] font-extrabold leading-tight md:text-[42px]">{p.answer.q}</h2>
          <div className="space-y-5 text-[17px] leading-relaxed text-charcoal/80 md:text-lg">
            {p.answer.a.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container">
          <SectionHeading eyebrow="What's included" title={`What Our ${p.name.replace(/ Services$/, "")} Work Covers`} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.includes.map((it, i) => (
              <Reveal key={it.t} delay={(i % 3) * 0.08}>
                <article className="group card-offset h-full bg-cream-soft p-7 hover:-translate-x-1 hover:-translate-y-1 hover:bg-white hover:shadow-offset-lg">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-orange text-charcoal"><Check className="h-5 w-5" strokeWidth={2.6} aria-hidden /></span>
                  <h3 className="mt-5 font-display text-[22px] font-extrabold">{it.t}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{it.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-sand/60 py-24 md:py-28">
        <div className="container grid gap-6 md:grid-cols-2">
          {[{ h: "Who it suits", list: p.suits, cls: "bg-cream-soft" }, { h: "What we need from you", list: p.needs, cls: "bg-orange" }].map(({ h, list, cls }, i) => (
            <Reveal key={h} delay={i * 0.1}>
              <div className={`card-offset h-full p-7 md:p-10 ${cls}`}>
                <h2 className="font-display text-[26px] font-extrabold md:text-[32px]">{h}</h2>
                <ul className="mt-6 space-y-4">
                  {list.map((t) => (
                    <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-charcoal/85">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-burgundy" strokeWidth={3} aria-hidden />{t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
        <div className="container relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading tone="dark" eyebrow="How it works" title={`Our ${p.name.replace(/ Services$/, "")} Process`} highlight={["Process"]} />
          <ol className="space-y-8">
            {p.process.map((s, i) => (
              <Reveal key={s.t} as="li" delay={i * 0.06}>
                <div className="flex gap-5 border-b border-cream/10 pb-8">
                  <span className="font-display text-[15px] font-bold tracking-[0.16em] text-orange-glow" aria-hidden>0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[22px] font-bold !text-cream">{s.t}</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-cream/75">{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Pricing" title="What Affects the Cost" highlight={["Cost"]} text={p.cost.lead} />
            <Reveal delay={0.2} className="mt-8"><EnquiryButton type="service" service={p.enquiryService}>Ask for a Quote</EnquiryButton></Reveal>
          </div>
          <dl className="grid gap-5 sm:grid-cols-2">
            {p.cost.factors.map((f) => (
              <div key={f.t} className="rounded-2xl border-[1.5px] border-charcoal/15 bg-white/70 p-6">
                <dt className="font-display text-[19px] font-extrabold text-burgundy">{f.t}</dt>
                <dd className="mt-2 text-[15.5px] leading-relaxed text-muted">{f.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Faqs items={p.faqs} title={`${p.name.replace(/ Services$/, "")} Questions, Answered`} highlight={["Answered"]} className="border-t-[1.5px] border-charcoal/10 bg-cream-soft" />

      <section className="py-24 md:py-28">
        <div className="container">
          <h2 className="font-display text-[30px] font-extrabold md:text-[40px]">Services that work well together</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={servicePath(r.slug)} className="group card-offset flex h-full flex-col bg-cream-soft p-7 hover:-translate-x-1 hover:-translate-y-1 hover:bg-white hover:shadow-offset-lg">
                  <ServiceIcon k={r.icon} tile="bg-cream text-burgundy" />
                  <span className="mt-6 font-display text-[22px] font-extrabold leading-tight text-burgundy">{r.name}</span>
                  <span className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{r.metaDescription}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-burgundy">View {r.name} <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA title="Tell Us What You Want to Build." text="Share your goal, timeline and budget range. We'll reply with questions or a clear next step." />
    </>
  );
}
