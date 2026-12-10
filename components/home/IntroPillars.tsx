"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { fadeUp, Stagger } from "../ui/Reveal";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const pillars = [
  { no: "01", title: "Design", text: "Create a powerful brand identity and digital experience that makes your business stand out.", href: "/services/#branding-creative-design", tone: "bg-burgundy text-cream", sub: "text-cream/75", art: <PenArt /> },
  { no: "02", title: "Marketing", text: "Reach the right audience, generate leads and build meaningful customer relationships.", href: "/services/#social-media-marketing", tone: "bg-cream-peach text-burgundy", sub: "text-charcoal/70", art: <SignalArt /> },
  { no: "03", title: "Growth", text: "Turn your digital presence into measurable business opportunities through strategic marketing.", href: "/services/#digital-strategy-analytics", tone: "bg-orange text-charcoal", sub: "text-charcoal/85", art: <GrowthArt /> },
];

export function IntroPillars() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeading align="center" eyebrow="What we do" title="Everything Your Brand Needs to Move Forward." highlight={["Forward"]}
          text="From building your brand identity to driving measurable business growth, NewFrame brings creativity, strategy and technology together under one roof." />
        <Stagger className="mt-16 grid gap-7 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.article key={p.no} variants={fadeUp} className={`group card-offset relative flex min-h-[380px] flex-col overflow-hidden p-7 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-offset-lg md:p-8 ${p.tone} ${i === 1 ? "md:mt-10" : ""}`}>
              <div className="flex items-start justify-between">
                <span className="font-display text-sm font-bold tracking-[0.18em] opacity-80">{p.no}</span>
                <div className="h-24 w-28">{p.art}</div>
              </div>
              <h3 className={`mt-auto font-display text-[34px] font-extrabold uppercase tracking-tight ${i === 1 ? "!text-burgundy" : "!text-current"}`}>{p.title}</h3>
              <p className={`mt-3 text-[16px] leading-relaxed ${p.sub}`}>{p.text}</p>
              <Link href={p.href} className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold">
                <span className="relative">Learn more<span className="absolute -bottom-0.5 left-0 h-[1.5px] w-0 bg-current transition-all duration-300 group-hover:w-full" /></span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
              </Link>
              {/* scan line sweeps on hover */}
              <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[scan_1s_ease-out]" />
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* Pen tool drawing a bezier curve with anchor handles */
function PenArt() {
  return (
    <svg viewBox="0 0 112 96" className="h-full w-full overflow-visible" aria-hidden>
      <motion.path d="M8 80 C 30 10, 70 10, 96 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }} />
      <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.9 }}>
        <line x1="8" y1="80" x2="30" y2="12" stroke="#FFCC00" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="96" y1="64" x2="70" y2="12" stroke="#FFCC00" strokeWidth="1.2" strokeDasharray="3 3" />
        {[[8, 80], [96, 64]].map(([x, y]) => <rect key={x} x={x - 4} y={y - 4} width="8" height="8" fill="#FAFAF7" stroke="#FFCC00" strokeWidth="1.5" />)}
        {[[30, 12], [70, 12]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" fill="#FFCC00" />)}
      </motion.g>
      <motion.g initial={{ x: 0, y: 0 }} animate={{ x: [0, 12, 0], y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <path d="M86 52 l10 12 l-4 10 l-8 -2 z" fill="currentColor" opacity=".9" />
      </motion.g>
    </svg>
  );
}

/* Megaphone broadcasting signal waves */
function SignalArt() {
  return (
    <svg viewBox="0 0 112 96" className="h-full w-full overflow-visible text-burgundy" aria-hidden>
      <path d="M14 40 h14 l30 -18 v52 l-30 -18 h-14 z" fill="currentColor" />
      <path d="M24 56 l6 20 h9 l-5 -20" fill="currentColor" opacity=".8" />
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d={`M${68 + i * 12} ${30 - i * 6} Q ${80 + i * 14} 48 ${68 + i * 12} ${66 + i * 6}`} fill="none" stroke="#FFCC00" strokeWidth="3" strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], x: [0, 6, 10] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.35, ease: "easeOut" }} />
      ))}
    </svg>
  );
}

/* Bars rising with trend arrow */
function GrowthArt() {
  const bars = [26, 42, 58, 78];
  return (
    <svg viewBox="0 0 112 96" className="h-full w-full overflow-visible" aria-hidden>
      {bars.map((h, i) => (
        <motion.rect key={i} x={10 + i * 24} y={90 - h} width="16" height={h} rx="3" fill="currentColor" opacity={0.55 + i * 0.15}
          style={{ transformOrigin: `${18 + i * 24}px 90px` }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 120, damping: 12 }} />
      ))}
      <motion.path d="M6 64 L 40 40 L 60 50 L 102 10" fill="none" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.7, duration: 0.9 }} />
      <motion.path d="M88 8 L 104 8 L 104 24" fill="none" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.5 }} />
    </svg>
  );
}
