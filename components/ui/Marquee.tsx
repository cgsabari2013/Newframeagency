"use client";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

/** Ticker that speeds up and flips direction with scroll velocity — like a live data feed. */
export function Marquee({ items, baseVelocity = -2.2, className = "" }: { items: string[]; baseVelocity?: number; className?: string }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2000, 0, 2000], [6, 0, -6]);
  const dir = useRef(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-[22px] font-extrabold uppercase tracking-[-0.01em] md:px-9 md:text-[30px]">{t}</span>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden className="shrink-0 text-orange"><path d="M7 2H20V20H12" fill="none" stroke="currentColor" strokeWidth="3" /><rect x="3" y="8" width="7" height="7" fill="currentColor" /></svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div className="flex w-max" style={{ x, skewX: skew }} aria-hidden>
        {row}{row}{row}{row}
      </motion.div>
      <p className="sr-only">{items.join(", ")}</p>
    </div>
  );
}
