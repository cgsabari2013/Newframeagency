"use client";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { Search, Compass, PenTool, TrendingUp } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const steps = [
  { no: "01", t: "Discover", d: "Understand your business, audience, goals and challenges.", I: Search },
  { no: "02", t: "Strategise", d: "Develop the right creative and digital marketing approach.", I: Compass },
  { no: "03", t: "Create", d: "Design, develop and execute the strategy.", I: PenTool },
  { no: "04", t: "Grow", d: "Launch, measure, optimise and improve.", I: TrendingUp },
];

/** Scroll-drawn pipeline: the line fills as you scroll, nodes "connect" as the signal reaches them. */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(p, "change", (v) => setReached(Math.min(4, Math.floor(v * 4.2 + 0.25))));

  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeading align="center" eyebrow="Our process" title="From First Conversation to Final Impact." highlight={["Impact."]} />
        <div ref={ref} className="relative mt-16 md:mt-20">
          {/* desktop track */}
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[31px] hidden h-[3px] rounded bg-burgundy/10 md:block">
            <motion.div className="h-full origin-left rounded bg-brand-gradient" style={{ scaleX: p }} />
            <span className="absolute -top-[4px] left-0 h-[11px] w-[11px] rounded-full bg-orange shadow-[0_0_12px_#FFCC00] animate-[packetX_3.2s_linear_infinite]" />
          </div>
          {/* mobile track */}
          <div aria-hidden className="absolute bottom-6 left-[31px] top-6 w-[3px] rounded bg-burgundy/10 md:hidden">
            <motion.div className="w-full origin-top rounded bg-brand-gradient" style={{ scaleY: p, height: "100%" }} />
          </div>

          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map(({ no, t, d, I }, i) => {
              const on = reached > i;
              return (
                <li key={no} className="flex gap-6 md:flex-col md:items-center md:text-center">
                  <span className={`relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-[1.5px] border-charcoal transition-all duration-500 ${on ? "bg-burgundy text-cream shadow-offset-orange" : "bg-cream-soft text-burgundy"}`}>
                    {on && <span aria-hidden className="absolute inset-0 rounded-2xl border-2 border-orange animate-ping2" />}
                    <I className="h-6 w-6" aria-hidden />
                  </span>
                  <div className="pt-1 md:pt-6">
                    <span className={`font-display text-[13px] font-bold tracking-[0.18em] transition-colors ${on ? "text-burgundy-rich" : "text-muted"}`}>{no}</span>
                    <h3 className="mt-1 font-display text-[24px] font-extrabold uppercase tracking-tight">{t}</h3>
                    <p className="mt-2 max-w-[260px] text-[15.5px] leading-relaxed text-muted md:mx-auto">{d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
