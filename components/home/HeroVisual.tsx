"use client";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, AnimatePresence, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bell, Heart, MessageCircle, Send, Play, TrendingUp } from "lucide-react";

/**
 * Hero composition — a living "creative studio" scene built entirely in code (no stock photos):
 * a website assembling itself in a browser, an analytics card drawing its curve,
 * a social post collecting likes, a brand kit, an enquiry notification and floating 3D forms.
 * All sizes use container-query units so the scene scales perfectly on any screen.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
      className="relative mx-auto aspect-square w-full max-w-[620px] select-none [container-type:inline-size]"
      aria-label="Illustration: a website being designed, a marketing dashboard, a social media post and a brand kit"
      role="img"
    >
      {/* offset outline arch + burgundy arch */}
      <Layer depth={6} sx={sx} sy={sy} className="absolute left-[22%] top-[6%] h-[80%] w-[56%]">
        <motion.div
          className="absolute inset-0 translate-x-[3.2cqw] translate-y-[2.4cqw] rounded-b-[4cqw] rounded-t-[30cqw] border-[0.45cqw] border-orange"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}
        />
        <motion.div
          className="grain absolute inset-0 overflow-hidden rounded-b-[4cqw] rounded-t-[30cqw] bg-deep-gradient"
          initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.1, delay: 0.2, ease: [0.77, 0, 0.18, 1] }}
        >
          <div className="dash-stripes absolute -left-[10%] top-[8%] h-[30%] w-[60%] rotate-12 text-orange/25 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
          <div className="absolute -bottom-[20%] -right-[20%] h-[70%] w-[90%] rounded-full bg-orange/35 blur-[6cqw]" />
          {/* open "frame" brand motif drawing itself */}
          <svg viewBox="0 0 100 100" className="absolute left-[18%] top-[16%] w-[64%] overflow-visible" aria-hidden>
            <motion.path
              d="M30 8 H92 V92 H60" fill="none" stroke="#FFF8F0" strokeOpacity=".22" strokeWidth="3" strokeLinecap="square"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.9, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>
      </Layer>

      {/* rotating badge */}
      <Layer depth={14} sx={sx} sy={sy} className="absolute left-[56%] top-[2%] z-20 h-[19cqw] w-[19cqw]">
        <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 1.1, stiffness: 120, damping: 14 }} className="relative h-full w-full rounded-full bg-cream shadow-soft">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
            <defs><path id="badgePath" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" /></defs>
            <text fontSize="9.6" fontWeight="800" letterSpacing="2.6" fill="#790C13" fontFamily="Plus Jakarta Sans Variable, sans-serif">
              <textPath href="#badgePath">DESIGN • MARKETING • GROWTH •</textPath>
            </text>
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/nf-mark.png" alt="" className="absolute left-1/2 top-1/2 w-[38%] -translate-x-1/2 -translate-y-1/2" />
        </motion.div>
      </Layer>

      {/* 3D forms */}
      <Layer depth={-18} sx={sx} sy={sy} className="absolute right-[4%] top-[30%] z-10 h-[11cqw] w-[11cqw]">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.4, type: "spring" }} className="h-full w-full animate-float rounded-full bg-[radial-gradient(circle_at_32%_28%,#FFB08A_0%,#FF713A_28%,#F0440B_55%,#790C13_100%)] shadow-[0_2cqw_4cqw_-1cqw_rgba(121,12,19,.55)]" />
      </Layer>
      <Layer depth={-10} sx={sx} sy={sy} className="absolute bottom-[2%] left-[40%] z-0 h-[14cqw] w-[14cqw]">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.6, type: "spring" }} className="h-full w-full animate-float-slow">
          <div className="h-full w-full rounded-full bg-[conic-gradient(from_200deg,#790C13,#F0440B,#FFB08A,#F0440B,#790C13)] [mask:radial-gradient(circle,transparent_42%,#000_43%)] [transform:rotateX(62deg)]" />
        </motion.div>
      </Layer>
      <Layer depth={22} sx={sx} sy={sy} className="absolute left-[8%] top-[4%] z-10 h-[6cqw] w-[6cqw]">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1, rotate: 45 }} transition={{ delay: 1.5, type: "spring" }} className="h-full w-full animate-float rounded-[1.2cqw] bg-gradient-to-br from-burgundy-rich to-burgundy-deep shadow-[0.8cqw_0.8cqw_0_#F0440B]" />
      </Layer>

      {/* browser — website building itself */}
      <Layer depth={10} sx={sx} sy={sy} className="absolute left-[3%] top-[33%] z-20 w-[62%]">
        <Pop delay={0.55}><BrowserBuild /></Pop>
      </Layer>

      {/* analytics */}
      <Layer depth={18} sx={sx} sy={sy} className="absolute right-0 top-[13%] z-30 w-[42%]">
        <Pop delay={0.8}><AnalyticsCard /></Pop>
      </Layer>

      {/* social post */}
      <Layer depth={24} sx={sx} sy={sy} className="absolute bottom-[5%] right-[1%] z-30 w-[34%]">
        <Pop delay={1.0}><SocialPost /></Pop>
      </Layer>

      {/* brand kit */}
      <Layer depth={16} sx={sx} sy={sy} className="absolute left-0 top-[12%] z-30 w-[28%]">
        <Pop delay={1.15}><BrandKit /></Pop>
      </Layer>

      {/* notification */}
      <Layer depth={28} sx={sx} sy={sy} className="absolute bottom-[9%] left-[1%] z-40 w-[40%]">
        <Toast />
      </Layer>
    </div>
  );
}

function Layer({ children, depth, sx, sy, className }: { children: ReactNode; depth: number; sx: MotionValue<number>; sy: MotionValue<number>; className: string }) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);
  return <motion.div className={className} style={{ x, y }}>{children}</motion.div>;
}

function Pop({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function useLoop(steps: number, ms: number, start = 0) {
  const reduce = useReducedMotion();
  const [s, setS] = useState(reduce ? steps - 1 : start);
  useEffect(() => {
    if (reduce) { setS(steps - 1); return; }
    const id = setInterval(() => setS((v) => (v + 1) % steps), ms);
    return () => clearInterval(id);
  }, [reduce, steps, ms]);
  return s;
}

const card = "rounded-[2.4cqw] border-[0.3cqw] border-charcoal bg-cream-soft shadow-[1.2cqw_1.2cqw_0_0_#242222]";

function BrowserBuild() {
  // 0 blank → 1 nav → 2 headline → 3 image → 4 button → 5 cursor click → 6 hold → 7 hold
  const step = useLoop(8, 850, 0);
  const on = (n: number) => step >= n;
  return (
    <div className={`${card} overflow-hidden`}>
      <div className="flex items-center gap-[1cqw] border-b-[0.3cqw] border-charcoal/10 bg-cream px-[2cqw] py-[1.4cqw]">
        <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-orange" />
        <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-[#F5B83D]" />
        <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-burgundy/30" />
        <span className="ml-[2cqw] flex-1 truncate rounded-full bg-white px-[2cqw] py-[0.6cqw] text-[1.9cqw] font-medium text-muted">yourbrand.com</span>
      </div>
      <div className="relative h-[34cqw] p-[2.6cqw]">
        <motion.div className="flex items-center justify-between" animate={{ opacity: on(1) ? 1 : 0, y: on(1) ? 0 : -6 }}>
          <span className="h-[2cqw] w-[9cqw] rounded-full bg-burgundy" />
          <span className="flex gap-[1.2cqw]">{[0, 1, 2].map((i) => <span key={i} className="h-[1.2cqw] w-[4cqw] rounded-full bg-charcoal/15" />)}</span>
        </motion.div>
        <div className="mt-[3cqw] grid grid-cols-[1.1fr_1fr] gap-[2.4cqw]">
          <div className="space-y-[1.3cqw]">
            {[0.95, 0.75, 0.55].map((w, i) => (
              <motion.span key={i} className="block h-[2.6cqw] origin-left rounded-[0.6cqw] bg-charcoal" style={{ width: `${w * 100}%` }} animate={{ scaleX: on(2) ? 1 : 0 }} transition={{ delay: i * 0.12, duration: 0.5 }} />
            ))}
            <motion.span className="block h-[1.2cqw] w-[80%] origin-left rounded-full bg-charcoal/15" animate={{ scaleX: on(2) ? 1 : 0 }} transition={{ delay: 0.4 }} />
            <motion.span
              className="relative mt-[2cqw] flex h-[4.6cqw] w-[16cqw] items-center justify-center rounded-full bg-brand-gradient text-[1.8cqw] font-bold text-white"
              animate={{ opacity: on(4) ? 1 : 0, scale: step === 5 ? 0.92 : 1 }}
            >
              Let&apos;s talk
              {step === 5 && <motion.span className="absolute inset-0 rounded-full border-[0.4cqw] border-orange" initial={{ scale: 1, opacity: 1 }} animate={{ scale: 1.6, opacity: 0 }} transition={{ duration: 0.7 }} />}
            </motion.span>
          </div>
          <motion.div className="relative overflow-hidden rounded-[1.6cqw] bg-gradient-to-br from-orange-glow to-burgundy" animate={{ clipPath: on(3) ? "inset(0% 0 0 0 round 1.6cqw)" : "inset(100% 0 0 0 round 1.6cqw)" }} transition={{ duration: 0.6 }}>
            <div className="absolute bottom-[12%] left-[12%] h-[40%] w-[40%] rounded-full bg-cream/30" />
            <div className="absolute right-[10%] top-[12%] h-[34%] w-[24%] rounded-t-full bg-cream/70" />
            <div className="h-[19cqw]" />
          </motion.div>
        </div>
        {/* design-tool cursor */}
        <motion.svg
          viewBox="0 0 18 18" className="absolute left-0 top-0 h-[3.6cqw] w-[3.6cqw]"
          animate={on(4) ? { x: "13cqw", y: "24cqw" } : on(2) ? { x: "40cqw", y: "15cqw" } : { x: "30cqw", y: "6cqw" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d="M1 1l6.2 15.2 2.2-6.4 6.4-2.2z" fill="#242222" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
        </motion.svg>
      </div>
    </div>
  );
}

function AnalyticsCard() {
  const path = "M0 52 C 14 48, 20 40, 32 42 S 52 30, 62 26 S 82 14, 100 6";
  return (
    <div className={`${card} p-[2.4cqw]`}>
      <div className="flex items-center justify-between gap-[1cqw]">
        <span className="text-[2cqw] font-bold text-charcoal">Campaign reach</span>
        <span className="rounded-full bg-cream-peach px-[1.3cqw] py-[0.4cqw] text-[1.5cqw] font-semibold text-burgundy">Illustrative</span>
      </div>
      <svg viewBox="0 0 100 60" className="mt-[1.6cqw] w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="hv-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F0440B" stopOpacity=".35" /><stop offset="1" stopColor="#F0440B" stopOpacity="0" /></linearGradient>
        </defs>
        {[15, 30, 45].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#242222" strokeOpacity=".07" strokeDasharray="2 3" />)}
        <motion.path d={`${path} V60 H0Z`} fill="url(#hv-area)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.8 }} />
        <motion.path d={path} fill="none" stroke="#790C13" strokeWidth="2.4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 1.6, ease: "easeInOut" }} />
        <motion.circle cx="100" cy="6" r="3.2" fill="#F0440B" stroke="#fff" strokeWidth="1.4" initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} transition={{ delay: 2.8, duration: 0.5 }} />
      </svg>
      <div className="mt-[1.4cqw] flex items-end gap-[0.9cqw]">
        {[30, 45, 38, 60, 72, 90].map((h, i) => (
          <motion.span key={i} className="block w-full origin-bottom rounded-t-[0.5cqw] bg-burgundy/80 last:bg-orange" style={{ height: `${h * 0.08}cqw` }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1.6 + i * 0.08, type: "spring", stiffness: 160, damping: 14 }} />
        ))}
        <span className="ml-[0.6cqw] grid h-[4.4cqw] w-[4.4cqw] shrink-0 place-items-center rounded-full bg-orange/10 text-orange"><TrendingUp className="h-[2.6cqw] w-[2.6cqw]" /></span>
      </div>
    </div>
  );
}

function SocialPost() {
  const beat = useLoop(3, 1400, 0);
  const liked = beat !== 0;
  const [bursts, setBursts] = useState<number[]>([]);
  useEffect(() => {
    if (beat === 1) {
      const id = Date.now();
      setBursts((b) => [...b.slice(-2), id]);
    }
  }, [beat]);
  return (
    <div className={`${card} relative p-[1.8cqw]`}>
      <div className="flex items-center gap-[1.2cqw]">
        <span className="grid h-[4.4cqw] w-[4.4cqw] place-items-center rounded-full bg-cream ring-[0.3cqw] ring-orange">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/nf-mark.png" alt="" className="w-[62%]" />
        </span>
        <span className="space-y-[0.6cqw]"><span className="block h-[1.2cqw] w-[10cqw] rounded-full bg-charcoal" /><span className="block h-[1cqw] w-[6cqw] rounded-full bg-charcoal/20" /></span>
      </div>
      <div className="relative mt-[1.6cqw] grid aspect-[4/4.2] place-items-center overflow-hidden rounded-[1.4cqw] bg-[linear-gradient(160deg,#FF713A,#F0440B_45%,#790C13)]">
        <span className="absolute -left-[10%] top-[15%] h-[45%] w-[45%] rounded-full bg-cream/25" />
        <span className="absolute bottom-0 right-[8%] h-[55%] w-[34%] rounded-t-full bg-burgundy-deep/60" />
        <span className="relative grid h-[7cqw] w-[7cqw] place-items-center rounded-full bg-white/90 text-burgundy"><Play className="ml-[0.3cqw] h-[3cqw] w-[3cqw] fill-current" /></span>
        <span className="absolute left-[1.2cqw] top-[1.2cqw] rounded-full bg-charcoal/60 px-[1.2cqw] py-[0.3cqw] text-[1.5cqw] font-bold text-white">Reel</span>
      </div>
      <div className="relative mt-[1.4cqw] flex items-center gap-[1.8cqw] text-charcoal">
        <motion.span animate={{ scale: beat === 1 ? [1, 1.35, 1] : 1 }} transition={{ duration: 0.45 }} className="relative">
          <Heart className={`h-[3cqw] w-[3cqw] transition-colors ${liked ? "fill-orange text-orange" : ""}`} />
          {bursts.map((id) => (
            <span key={id} className="pointer-events-none absolute left-0 top-0">
              {[-14, -4, 8, 16].map((dx, i) => (
                <Heart key={i} className="absolute h-[2.2cqw] w-[2.2cqw] fill-orange text-orange" style={{ ["--dx" as string]: `${dx}px`, animation: `floatHeart 1.4s ${i * 0.12}s ease-out forwards`, opacity: 0 }} />
              ))}
            </span>
          ))}
        </motion.span>
        <MessageCircle className="h-[3cqw] w-[3cqw]" />
        <Send className="h-[3cqw] w-[3cqw]" />
      </div>
      <span className="mt-[1cqw] block h-[1cqw] w-[70%] rounded-full bg-charcoal/15" />
    </div>
  );
}

function BrandKit() {
  const colors = ["#790C13", "#F0440B", "#FFF8F0", "#242222"];
  return (
    <div className={`${card} p-[2cqw]`}>
      <div className="text-[1.7cqw] font-bold uppercase tracking-[0.12em] text-muted">Brand kit</div>
      <div className="mt-[1.4cqw] grid grid-cols-4 gap-[0.8cqw]">
        {colors.map((c, i) => (
          <motion.span key={c} className="aspect-square rounded-[0.8cqw] border-[0.25cqw] border-charcoal/15" style={{ background: c }} initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 1.5 + i * 0.1, type: "spring", stiffness: 260, damping: 16 }} />
        ))}
      </div>
      <div className="mt-[1.4cqw] flex items-end justify-between">
        <span className="font-display text-[6.4cqw] font-extrabold leading-none tracking-tight text-burgundy">Aa</span>
        <span className="mb-[0.6cqw] space-y-[0.6cqw]"><span className="block h-[1cqw] w-[8cqw] rounded-full bg-charcoal/70" /><span className="block h-[1cqw] w-[6cqw] rounded-full bg-charcoal/20" /></span>
      </div>
    </div>
  );
}

function Toast() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const first = setTimeout(() => setShow(true), 2600);
    if (reduce) return () => clearTimeout(first);
    const id = setInterval(() => setShow((s) => !s), 3200);
    return () => { clearTimeout(first); clearInterval(id); };
  }, [reduce]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, x: -30, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="flex items-center gap-[1.6cqw] rounded-[2cqw] bg-charcoal p-[1.6cqw] pr-[2.4cqw] text-cream shadow-lift"
        >
          <span className="relative grid h-[5.4cqw] w-[5.4cqw] shrink-0 place-items-center rounded-[1.4cqw] bg-orange">
            <Bell className="h-[2.8cqw] w-[2.8cqw] animate-[wiggle_.6s_ease-in-out_2]" />
            <span className="absolute -right-[0.4cqw] -top-[0.4cqw] h-[1.6cqw] w-[1.6cqw] rounded-full border-[0.3cqw] border-charcoal bg-[#25D366]" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[2cqw] font-bold">New enquiry received</span>
            <span className="block text-[1.6cqw] text-cream/60">Website form · just now</span>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
