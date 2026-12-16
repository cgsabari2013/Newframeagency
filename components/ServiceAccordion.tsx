"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Check } from "lucide-react";
import { services } from "@/lib/services";
import { pagesForService, servicePath } from "@/lib/service-links";
import type { VisualKind } from "@/lib/projects";
import { ServiceIcon } from "./ui/ServiceIcon";
import { EnquiryButton } from "./EnquiryButton";
import { CalendarDays } from "lucide-react";
import { ProjectVisual } from "./visuals/ProjectVisual";

const visualFor: Record<string, VisualKind> = { brand: "brand", social: "social", ads: "ads", seo: "web", web: "web", video: "video", content: "print", email: "app", influencer: "social", strategy: "ads" };
const toneFor = ["burgundy", "peach", "orange", "sand", "charcoal", "charcoal", "peach", "burgundy", "orange", "sand"] as const;

export function ServiceAccordion() {
  const [open, setOpen] = useState<string[]>([services[0].slug]);

  useEffect(() => {
    const sync = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (services.some((s) => s.slug === h)) {
        setOpen((o) => (o.includes(h) ? o : [...o, h]));
        const go = () => document.getElementById(h)?.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(go, 80);
        setTimeout(go, 900); // correct the position once the panel and entrance animations have settled
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  // The decorative drawing is only mounted once a panel has been opened.
  const [seen, setSeen] = useState<string[]>([services[0].slug]);
  useEffect(() => setSeen((v) => Array.from(new Set([...v, ...open]))), [open]);

  const toggle = (slug: string) => setOpen((o) => (o.includes(slug) ? o.filter((s) => s !== slug) : [...o, slug]));

  return (
    <>
      <nav aria-label="Service categories" className="sticky top-[68px] z-30 border-y border-burgundy/10 bg-cream/85 backdrop-blur-xl">
        <div className="container no-scrollbar flex gap-2 overflow-x-auto py-3">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="shrink-0 rounded-full border border-burgundy/15 bg-white/70 px-3.5 py-2 text-[13.5px] font-semibold text-charcoal transition hover:border-orange hover:text-burgundy-rich">
              <span className="mr-1.5 text-burgundy-rich">{s.no}</span>{s.title.replace(" (SEO)", "")}
            </a>
          ))}
        </div>
      </nav>

      <div className="container py-16 md:py-24">
        <div className="divide-y-[1.5px] divide-charcoal/10 border-y-[1.5px] border-charcoal/10">
          {services.map((s, i) => {
            const isOpen = open.includes(s.slug);
            return (
              <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="scroll-mt-[150px]">
                {/* The whole row is clickable, but only the service name sits inside the heading. */}
                <div className="group relative flex w-full items-center gap-4 py-7 text-left md:gap-8 md:py-9">
                  <span aria-hidden className="hidden w-12 font-display text-[15px] font-bold tracking-[0.14em] text-burgundy-rich md:block">{s.no}</span>
                  <ServiceIcon k={s.icon} tile={isOpen ? "bg-burgundy text-cream" : "bg-white text-burgundy"} />
                  <div className="flex-1">
                    <h2 id={`${s.slug}-h`} className="!text-current">
                      <button type="button" onClick={() => toggle(s.slug)} aria-expanded={isOpen} aria-controls={`${s.slug}-panel`}
                        className={`block w-full text-left font-display text-[22px] font-extrabold leading-tight tracking-tight transition-colors after:absolute after:inset-0 after:content-[''] md:text-[34px] ${isOpen ? "text-burgundy-rich" : "text-burgundy group-hover:text-burgundy-rich"}`}>{s.title}</button>
                    </h2>
                    <p className="mt-1 hidden text-[15px] font-normal text-muted md:block">{s.short}</p>
                  </div>
                  <motion.span aria-hidden animate={{ rotate: isOpen ? 135 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${isOpen ? "border-orange bg-orange text-charcoal" : "border-charcoal/20 text-burgundy group-hover:border-orange"}`}>
                    <Plus className="h-5 w-5" />
                  </motion.span>
                </div>
                {/* Always in the HTML so search engines can read it; `inert` keeps closed panels out of the tab order. */}
                <motion.div id={`${s.slug}-panel`} role="region" aria-labelledby={`${s.slug}-h`} inert={!isOpen} initial={false} animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ height: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.3 } }} className="overflow-hidden">
                      <div className="grid gap-10 pb-12 md:pl-20 lg:grid-cols-[1.15fr_0.85fr]">
                        <div>
                          <p className="font-display text-[20px] font-semibold leading-snug text-charcoal md:text-[24px]">{s.description}</p>
                          <h3 className="mt-8 text-[13px] font-bold uppercase tracking-[0.16em] !text-burgundy-rich">What&apos;s included</h3>
                          <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                            {s.items.map((it, k) => (
                              <motion.li key={it} initial={false} animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }} transition={{ delay: isOpen ? 0.1 + k * 0.035 : 0 }}
                                className="flex items-start gap-3 text-[15.5px] text-charcoal">
                                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange/15 text-burgundy-rich"><Check className="h-3 w-3" strokeWidth={3} aria-hidden /></span>{it}
                              </motion.li>
                            ))}
                          </ul>
                          {pagesForService(s.slug).length > 0 && (
                            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                              {pagesForService(s.slug).map((p) => (
                                <Link key={p.slug} href={servicePath(p.slug)} className="inline-flex items-center gap-1.5 py-1 text-[15px] font-bold text-burgundy underline decoration-orange decoration-2 underline-offset-4">
                                  {p.name} in detail <ArrowUpRight className="h-4 w-4" aria-hidden />
                                </Link>
                              ))}
                            </p>
                          )}
                          <div className="mt-9 flex flex-wrap gap-3">
                            <EnquiryButton type="service" service={s.title}>Enquire About This Service</EnquiryButton>
                            <EnquiryButton type="booking" service={s.title} variant="secondary" icon={<CalendarDays className="h-[17px] w-[17px]" />}>Book a 1-to-1 Session</EnquiryButton>
                          </div>
                        </div>
                        <div className="relative hidden lg:block">
                          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[22px] border-[1.5px] border-charcoal bg-orange" />
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border-[1.5px] border-charcoal">
                            {seen.includes(s.slug) && <ProjectVisual kind={visualFor[s.icon]} tone={toneFor[i]} label={false} />}
                            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-burgundy">Illustration</span>
                          </div>
                        </div>
                      </div>
                </motion.div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
