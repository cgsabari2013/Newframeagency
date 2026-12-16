"use client";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, UserRound } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

/* PLACEHOLDER SLOTS — replace with genuine, approved client testimonials only. */
const slots = [
  { quote: "This space is reserved for a genuine client testimonial. We only publish reviews from real clients, shared with their permission.", name: "Client Name", biz: "Business Name", role: "Testimonial slot 01" },
  { quote: "Your client's words about working with NewFrame — the experience, the process and the outcome — will appear here once provided.", name: "Client Name", biz: "Business Name", role: "Testimonial slot 02" },
  { quote: "Placeholder for a verified review. Add the client's quote, name, business and photo in the testimonials data file to publish it.", name: "Client Name", biz: "Business Name", role: "Testimonial slot 03" },
];

export function Testimonials() {
  const [[i, dir], set] = useState<[number, number]>([0, 1]);
  const go = useCallback((d: number) => set(([c]) => [(c + d + slots.length) % slots.length, d]), []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (!(document.activeElement as HTMLElement)?.closest?.("#testimonials")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go]);
  const s = slots[i];
  const onDrag = (_: unknown, info: PanInfo) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); };

  return (
    <section id="testimonials" data-nosnippet="" className="relative overflow-hidden bg-orange py-24 md:py-32" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="container">
        <SectionHeading eyebrow="Testimonials" title="Good Relationships. Better Results." highlight={["Better"]} />
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-[340px]">
            <div aria-hidden className="dash-stripes absolute -left-8 -top-6 h-32 w-32 text-charcoal/25 [mask-image:radial-gradient(closest-side,#000_60%,transparent)]" />
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] border-[1.5px] border-charcoal bg-burgundy" />
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, rotate: -3, y: 20 }} animate={{ opacity: 1, rotate: 0, y: 0 }} exit={{ opacity: 0, rotate: 3, y: -20 }} transition={{ duration: 0.45 }}
                className="relative grid aspect-[4/5] place-items-center rounded-[28px] border-[1.5px] border-charcoal bg-cream-soft">
                <div className="text-center">
                  <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-cream-sand text-burgundy/50"><UserRound className="h-12 w-12" aria-hidden /></span>
                  <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">Client photo placeholder</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div aria-live="polite">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure key={i} custom={dir} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2} onDragEnd={onDrag}
                initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -60 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="cursor-grab active:cursor-grabbing">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-burgundy">Placeholder · {s.role}</span>
                <Quote className="mt-6 h-10 w-10 fill-charcoal text-charcoal" aria-hidden />
                <blockquote className="mt-4 font-display text-[24px] font-bold leading-snug tracking-tight text-charcoal md:text-[32px]">“{s.quote}”</blockquote>
                <figcaption className="mt-8">
                  <span className="block font-display text-lg font-extrabold text-burgundy">{s.name}</span>
                  <span className="text-[15px] text-muted">{s.biz}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <div className="mt-10 flex items-center gap-4">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-charcoal bg-cream-soft transition hover:-translate-x-0.5 hover:bg-charcoal hover:text-cream"><ArrowLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-charcoal bg-charcoal text-cream transition hover:translate-x-0.5 hover:bg-burgundy"><ArrowRight className="h-5 w-5" /></button>
              <div className="ml-2 flex gap-2" role="tablist" aria-label="Choose testimonial">
                {slots.map((_, k) => (
                  <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`Testimonial ${k + 1}`} onClick={() => set([k, k > i ? 1 : -1])} className="grid h-11 w-6 place-items-center">
                    <span className={`block h-2 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-burgundy" : "w-2 bg-burgundy/25"}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
