"use client";
import { motion } from "framer-motion";
import { Lightbulb, Compass, Layers, Fingerprint, Rocket } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { FunnelViz } from "../visuals/FunnelViz";
import { MaskReveal } from "../ui/Reveal";

const benefits = [
  { t: "Creative Thinking", d: "Ideas that make people stop scrolling and start paying attention.", I: Lightbulb },
  { t: "Strategy-First Approach", d: "Every design and campaign begins with your goals, audience and market.", I: Compass },
  { t: "Integrated Digital Services", d: "Design, content, ads, SEO and web under one roof — one team, one direction.", I: Layers },
  { t: "Personalised Solutions", d: "Plans shaped around your business, budget and stage of growth.", I: Fingerprint },
  { t: "Growth-Focused Execution", d: "We launch, measure and refine so your marketing keeps improving.", I: Rocket },
];

export function WhySection() {
  return (
    <section className="grain relative overflow-hidden bg-burgundy py-24 text-cream md:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full bg-orange/25 blur-[140px]" />
      <div className="container relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[520px]">
          <div aria-hidden className="dash-stripes absolute -left-6 top-10 h-44 w-44 -rotate-6 text-orange/70 [mask-image:radial-gradient(closest-side,#000_60%,transparent)]" />
          <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-[28px] rounded-t-[260px] border-[2px] border-orange" />
          <MaskReveal className="relative rounded-b-[28px] rounded-t-[260px] bg-burgundy-ink shadow-lift" color="#FFCC00">
            <div className="relative aspect-[4/5] w-full">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(255,204,0,.45),transparent_60%)]" />
              <FunnelViz className="absolute inset-x-[6%] bottom-[2%] top-[14%]" />
            </div>
          </MaskReveal>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 }} className="absolute -right-2 bottom-10 rounded-2xl border-[1.5px] border-charcoal bg-cream px-4 py-3 text-charcoal shadow-offset sm:-right-8">
            <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-burgundy-rich">Our focus</span>
            <span className="font-display text-[18px] font-extrabold text-burgundy">From attention → action</span>
          </motion.div>
        </div>

        <div>
          <SectionHeading tone="dark" eyebrow="Why NewFrame" title="Why Partner With NewFrame?" highlight={["NewFrame?"]}
            text="We believe great marketing starts with great thinking. We combine creative execution, strategic planning and performance-driven marketing to help businesses move forward." />
          <ul className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
            {benefits.map(({ t, d, I }, i) => (
              <motion.li key={t} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.08, duration: 0.6 }}
                className="group flex items-start gap-5 py-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cream/20 text-orange-glow transition-all duration-300 group-hover:rotate-[-10deg] group-hover:border-orange group-hover:bg-orange group-hover:text-charcoal">
                  <I className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-[20px] font-bold text-cream transition-transform duration-300 group-hover:translate-x-1">{t}</span>
                  <span className="mt-1 block text-[15.5px] leading-relaxed text-cream/70">{d}</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
