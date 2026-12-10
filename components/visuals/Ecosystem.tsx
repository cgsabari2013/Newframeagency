"use client";
import { motion } from "framer-motion";
import { PenTool, Megaphone, PenLine, Code2 } from "lucide-react";

const nodes = [
  { t: "Design", I: PenTool, x: 50, y: 8 },
  { t: "Marketing", I: Megaphone, x: 92, y: 50 },
  { t: "Content", I: PenLine, x: 50, y: 92 },
  { t: "Digital execution", I: Code2, x: 8, y: 50 },
];

/** Integrated agency diagram: four disciplines orbit the NewFrame core, with data pulses flowing along each link. */
export function Ecosystem() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px] [container-type:inline-size]" role="img" aria-label="Design, marketing, content and digital execution connected through one NewFrame team">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <circle cx="50" cy="50" r="42" fill="none" stroke="#790C13" strokeOpacity=".12" strokeDasharray="1 2" />
        <motion.circle cx="50" cy="50" r="28" fill="none" stroke="#F0440B" strokeOpacity=".35" strokeWidth=".4" strokeDasharray="3 3" animate={{ rotate: 360 }} style={{ transformOrigin: "50px 50px" }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />
        {nodes.map((n, i) => (
          <g key={n.t}>
            <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="#790C13" strokeOpacity=".25" strokeWidth=".5" />
            <circle r="1.3" fill="#F0440B">
              <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={`M${n.x},${n.y} L50,50`} />
            </circle>
            <circle r="1" fill="#790C13">
              <animateMotion dur="2.4s" begin={`${i * 0.6 + 1.2}s`} repeatCount="indefinite" path={`M50,50 L${n.x},${n.y}`} />
            </circle>
          </g>
        ))}
        {nodes.map((n, i) => {
          const m = nodes[(i + 1) % 4];
          return <path key={"arc" + i} d={`M${n.x},${n.y} Q50,50 ${m.x},${m.y}`} fill="none" stroke="#F0440B" strokeOpacity=".12" strokeWidth=".4" />;
        })}
      </svg>
      <motion.div initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 120 }}
        className="absolute left-1/2 top-1/2 grid h-[30cqw] w-[30cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[6cqw] border-[1.5px] border-charcoal bg-cream-soft shadow-offset">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/nf-mark.png" alt="" className="w-[60%]" />
      </motion.div>
      {nodes.map(({ t, I, x, y }, i) => (
        <motion.div key={t} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.12, type: "spring" }}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[1.4cqw]" style={{ left: `${x}%`, top: `${y}%` }}>
          <span className="grid h-[13cqw] w-[13cqw] place-items-center rounded-full bg-burgundy text-cream shadow-[0_0_0_2cqw_rgba(240,68,11,.12)]"><I className="h-[5.4cqw] w-[5.4cqw]" /></span>
          <span className="whitespace-nowrap rounded-full bg-cream-soft px-[2.4cqw] py-[0.8cqw] text-[3.2cqw] font-bold text-burgundy shadow-soft">{t}</span>
        </motion.div>
      ))}
    </div>
  );
}
