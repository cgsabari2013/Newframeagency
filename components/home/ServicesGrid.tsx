"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { serviceHref } from "@/lib/service-links";
import { SectionHeading } from "../ui/SectionHeading";
import { ServiceIcon } from "../ui/ServiceIcon";
import { Button } from "../ui/Button";
import { fadeUp, Stagger } from "../ui/Reveal";

export function ServicesGrid() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Services" title="Our Services" text="Everything you need to build, market and grow your brand digitally." />
          <Button href="/services/" variant="secondary" className="shrink-0">Explore All Services</Button>
        </div>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const featured = i === 0 || i === 5;
            const tone = i === 0 ? "bg-burgundy text-cream" : i === 5 ? "bg-charcoal text-cream" : "bg-cream-soft text-charcoal";
            return (
              <motion.article key={s.slug} variants={fadeUp} className={`${featured ? "md:col-span-2" : ""}`}>
                <Link href={serviceHref(s.slug)} className={`group card-offset relative flex h-full min-h-[290px] flex-col overflow-hidden p-6 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-offset-lg md:p-7 ${tone} ${!featured ? "hover:bg-white" : ""}`}>
                  <div className="flex items-start justify-between gap-4">
                    <span className={`font-display text-[13px] font-bold tracking-[0.16em] ${featured ? "text-orange-glow" : "text-burgundy-rich"}`}>{s.no}</span>
                    <ServiceIcon k={s.icon} tile={featured ? "bg-white/10 text-cream" : "bg-cream text-burgundy group-hover:bg-burgundy group-hover:text-cream transition-colors"} />
                  </div>
                  {featured && <div className="my-6 hidden md:block">{i === 0 ? <BrandStrip /> : <EditTimeline />}</div>}
                  <h3 className={`mt-auto pt-8 font-display text-[22px] font-extrabold leading-tight tracking-tight md:text-[24px] ${featured ? "!text-cream" : ""}`}>{s.title}</h3>
                  <p className={`mt-2.5 text-[15px] leading-relaxed ${featured ? "text-cream/70" : "text-muted"}`}>{s.short}</p>
                  <span className={`mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold ${featured ? "text-orange-glow" : "text-burgundy"}`}>
                    Explore Service
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
                  </span>
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-orange/15 to-transparent group-hover:animate-[scan_1s_ease-out]" />
                </Link>
              </motion.article>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function BrandStrip() {
  const sw = ["#FAFAF8", "#FFD400", "#FFD400", "#111111"];
  return (
    <div className="flex items-center gap-4" aria-hidden>
      <span className="font-display text-[56px] font-extrabold leading-none tracking-tight text-cream">Aa</span>
      <div className="flex -space-x-3">
        {sw.map((c, i) => (
          <motion.span key={c} className="h-12 w-12 rounded-full border-2 border-burgundy" style={{ background: c }} animate={{ y: [0, -8, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }} />
        ))}
      </div>
      <span className="ml-auto hidden rounded-full border border-cream/25 px-3 py-1 text-[12px] font-semibold text-cream/80 lg:inline">Identity system</span>
    </div>
  );
}

function EditTimeline() {
  const clips = [{ w: "28%", c: "bg-orange" }, { w: "18%", c: "bg-burgundy-rich" }, { w: "34%", c: "bg-orange-glow" }, { w: "20%", c: "bg-cream/40" }];
  return (
    <div className="relative rounded-xl bg-charcoal/30 p-3" aria-hidden>
      <div className="flex gap-1">{clips.map((c, i) => <span key={i} className={`h-7 rounded-md ${c.c}`} style={{ width: c.w }} />)}</div>
      <div className="mt-1 flex gap-1">{[40, 25, 35].map((w, i) => <span key={i} className="h-3 rounded bg-cream/20" style={{ width: `${w}%` }} />)}</div>
      <motion.span className="absolute bottom-1 top-1 w-[2px] bg-white shadow-[0_0_10px_#fff]" initial={{ left: "4%" }} animate={{ left: ["4%", "96%"] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
        <span className="absolute -left-[5px] -top-1 h-3 w-3 rotate-45 bg-white" />
      </motion.span>
    </div>
  );
}
