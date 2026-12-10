"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Plus, Check } from "lucide-react";
import { services } from "@/lib/services";
import type { VisualKind } from "@/lib/projects";
import { ServiceIcon } from "./ui/ServiceIcon";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { ProjectVisual } from "./visuals/ProjectVisual";
import { whatsappLink } from "@/lib/site";

const visualFor: Record<string, VisualKind> = { brand: "brand", social: "social", ads: "ads", seo: "web", web: "web", video: "video", content: "print", email: "app", influencer: "social", strategy: "ads" };
const toneFor = ["burgundy", "peach", "orange", "sand", "charcoal", "charcoal", "peach", "burgundy", "orange", "sand"] as const;

export function ServiceAccordion() {
  const [open, setOpen] = useState<string[]>([services[0].slug]);

  useEffect(() => {
    const sync = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (services.some((s) => s.slug === h)) {
        setOpen((o) => (o.includes(h) ? o : [...o, h]));
        setTimeout(() => document.getElementById(h)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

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
                <h2 id={`${s.slug}-h`} className="!text-current">
                  <button type="button" onClick={() => toggle(s.slug)} aria-expanded={isOpen} aria-controls={`${s.slug}-panel`}
                    className="group flex w-full items-center gap-4 py-7 text-left md:gap-8 md:py-9">
                    <span className="hidden w-12 font-display text-[15px] font-bold tracking-[0.14em] text-burgundy-rich md:block">{s.no}</span>
                    <ServiceIcon k={s.icon} tile={isOpen ? "bg-burgundy text-cream" : "bg-white text-burgundy"} />
                    <span className="flex-1">
                      <span className={`block font-display text-[22px] font-extrabold leading-tight tracking-tight transition-colors md:text-[34px] ${isOpen ? "text-burgundy-rich" : "text-burgundy group-hover:text-burgundy-rich"}`}>{s.title}</span>
                      <span className="mt-1 hidden text-[15px] font-normal text-muted md:block">{s.short}</span>
                    </span>
                    <motion.span animate={{ rotate: isOpen ? 135 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${isOpen ? "border-orange bg-orange text-charcoal" : "border-charcoal/20 text-burgundy group-hover:border-orange"}`}>
                      <Plus className="h-5 w-5" aria-hidden />
                    </motion.span>
                  </button>
                </h2>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`${s.slug}-panel`} key="panel" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ height: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.3 } }} className="overflow-hidden">
                      <div className="grid gap-10 pb-12 md:pl-20 lg:grid-cols-[1.15fr_0.85fr]">
                        <div>
                          <p className="font-display text-[20px] font-semibold leading-snug text-charcoal md:text-[24px]">{s.description}</p>
                          <h3 className="mt-8 text-[13px] font-bold uppercase tracking-[0.16em] !text-burgundy-rich">What&apos;s included</h3>
                          <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                            {s.items.map((it, k) => (
                              <motion.li key={it} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + k * 0.035 }}
                                className="flex items-start gap-3 text-[15.5px] text-charcoal">
                                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange/15 text-burgundy-rich"><Check className="h-3 w-3" strokeWidth={3} aria-hidden /></span>{it}
                              </motion.li>
                            ))}
                          </ul>
                          <div className="mt-9 flex flex-wrap gap-3">
                            <Button href={`/contact/?service=${s.slug}`}>Enquire About This Service</Button>
                            <Button href={whatsappLink(`Hi NewFrame! I'd like to know more about ${s.title}.`)} variant="secondary" icon={<WhatsAppIcon className="h-[18px] w-[18px] text-[#1DA851]" />}>WhatsApp Enquiry</Button>
                          </div>
                        </div>
                        <div className="relative hidden lg:block">
                          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[22px] border-[1.5px] border-charcoal bg-orange" />
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border-[1.5px] border-charcoal">
                            <ProjectVisual kind={visualFor[s.icon]} tone={toneFor[i]} label={false} />
                            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-burgundy">Illustration</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
