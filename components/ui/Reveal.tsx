"use client";
import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section" | "span" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </M>
  );
}

export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
export const fadeUp: Variants = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } };

export function Stagger({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {children}
    </motion.div>
  );
}

/** Image/visual reveal: a burgundy "frame" panel wipes away to uncover the content. */
export function MaskReveal({ children, className = "", delay = 0, color = "#111111" }: { children: ReactNode; className?: string; delay?: number; color?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.3, delay, ease }} className="h-full w-full">
        {children}
      </motion.div>
      <motion.div
        aria-hidden
        className="mask-panel absolute inset-0 z-10 origin-right"
        style={{ background: color }}
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, delay: delay + 0.05, ease: [0.77, 0, 0.18, 1] }}
      />
    </div>
  );
}
