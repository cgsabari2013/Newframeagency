"use client";
import { useEffect, useRef } from "react";

/**
 * Marketing funnel with live "audience" particles: cream dots pour in at the top (awareness),
 * are channelled through each stage and leave as glowing orange growth at the bottom.
 * Canvas particles + SVG stages; pauses off-screen; static frame for reduced motion.
 */
const TOP = 0.08, BOTTOM = 0.74, NECK = 0.86;
const half = (y: number) => (y < TOP ? 0.44 : y < BOTTOM ? 0.44 - ((y - TOP) / (BOTTOM - TOP)) * 0.36 : 0.08);
const stages = ["Awareness", "Interest", "Leads", "Growth"];

export function FunnelViz({ className = "relative" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = canvas.current!, w = wrap.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, running = false;
    type P = { u: number; y: number; v: number; r: number; ph: number };
    const make = (seed = Math.random()): P => ({ u: Math.random() * 2 - 1, y: -seed * 1.1, v: 0.0016 + Math.random() * 0.0018, r: 1.6 + Math.random() * 2.2, ph: Math.random() * 6.28 });
    const ps: P[] = Array.from({ length: 90 }, () => make(Math.random()));
    if (reduce) ps.forEach((p) => (p.y = Math.random() * 0.95));

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = w.clientWidth; H = w.clientHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        if (!reduce) { p.y += p.v * (p.y > BOTTOM ? 2.4 : 1); if (p.y > 1) Object.assign(p, make(0.05)); }
        if (p.y < 0) continue;
        const wob = Math.sin(t / 600 + p.ph) * 0.05;
        const hw = half(p.y);
        const x = (0.5 + (p.u * 0.92 + wob) * hw) * W;
        const y = p.y * H;
        const k = Math.min(1, Math.max(0, (p.y - TOP) / (NECK - TOP)));
        const r = Math.round(247 + (110 - 247) * k), g = Math.round(248 + (168 - 248) * k), b = Math.round(250 + (255 - 250) * k);
        const alpha = p.y > NECK ? Math.max(0, 1 - (p.y - NECK) / (1 - NECK)) : 1;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        if (k > 0.75) { ctx.shadowColor = "rgba(110,168,255,.9)"; ctx.shadowBlur = 10; } else ctx.shadowBlur = 0;
        ctx.arc(x, y, p.r * (p.y > BOTTOM ? 0.8 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const loop = (t: number) => { draw(t); if (running) raf = requestAnimationFrame(loop); };
    size();
    const ro = new ResizeObserver(() => { size(); draw(performance.now()); });
    ro.observe(w);
    const io = new IntersectionObserver(([e]) => {
      if (reduce) { draw(0); return; }
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(loop); }
      else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(w);
    return () => { running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  const ys = [TOP, TOP + (BOTTOM - TOP) / 4, TOP + (BOTTOM - TOP) / 2, TOP + ((BOTTOM - TOP) * 3) / 4, BOTTOM];
  return (
    <div ref={wrap} className={className} role="img" aria-label="Animated marketing funnel: audience moves from awareness to interest, leads and growth">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        {stages.map((s, i) => {
          const y0 = ys[i] * 100, y1 = ys[i + 1] * 100, h0 = half(ys[i]) * 100, h1 = half(ys[i + 1] - 0.0001) * 100;
          return <polygon key={s} points={`${50 - h0},${y0} ${50 + h0},${y0} ${50 + h1},${y1} ${50 - h1},${y1}`} fill={`rgba(255,248,240,${0.05 + i * 0.03})`} stroke="rgba(255,248,240,.28)" strokeWidth=".35" vectorEffect="non-scaling-stroke" />;
        })}
        <rect x="42" y={BOTTOM * 100} width="16" height={(NECK - BOTTOM) * 100} fill="rgba(31,91,255,.18)" stroke="rgba(31,91,255,.6)" strokeWidth=".35" vectorEffect="non-scaling-stroke" />
      </svg>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      {stages.map((s, i) => (
        <span key={s} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-burgundy-ink/70 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur-sm" style={{ top: `${((ys[i] + ys[i + 1]) / 2) * 100}%` }}>
          {s}
        </span>
      ))}
    </div>
  );
}
