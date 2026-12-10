"use client";
import { motion, useReducedMotion, useScroll, useTransform, LayoutGroup } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PenTool, Megaphone, TrendingUp, ArrowDown } from "lucide-react";
import { Button } from "../ui/Button";
import { ScrambleText } from "../ui/ScrambleText";
import { HeroVisual } from "./HeroVisual";

const lines = [
  { lead: "Build Your", key: "Brand", tag: "Design" },
  { lead: "Grow Your", key: "Business", tag: "Marketing" },
  { lead: "Make An", key: "Impact", tag: "Growth" },
];
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1300);
    if (reduce) return () => clearTimeout(t);
    const id = setInterval(() => setActive((a) => (a + 1) % lines.length), 2400);
    return () => { clearTimeout(t); clearInterval(id); };
  }, [reduce]);

  let wordIndex = 0;
  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-[112px] md:pb-24 md:pt-[136px]">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,#000_10%,transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-orange/15 blur-[120px]" />

      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <motion.div style={{ y: textY }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2.5 rounded-full border border-burgundy/15 bg-white/60 py-1.5 pl-2 pr-4 backdrop-blur">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange" /></span>
            <ScrambleText text="CREATIVE DIGITAL AGENCY" className="text-[12px] font-bold tracking-[0.18em] text-burgundy" />
          </motion.div>

          <LayoutGroup>
            <h1 className="h-display mt-6 text-[44px] leading-[1.04] sm:text-[60px] lg:text-[66px] xl:text-[76px]" aria-label="Build Your Brand. Grow Your Business. Make An Impact.">
              {lines.map((l, li) => (
                <span key={l.key} className="block" aria-hidden>
                  {l.lead.split(" ").map((w) => {
                    const i = wordIndex++;
                    return (
                      <span key={w + i} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                        <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 0.85, delay: 0.15 + i * 0.07, ease }}>{w}&nbsp;</motion.span>
                      </span>
                    );
                  })}
                  <span className="relative inline-block">
                    <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                      <motion.span className="hl inline-block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 0.85, delay: 0.15 + wordIndex++ * 0.07, ease }}>
                        {l.key}<span className="-ml-[0.06em]">.</span>
                      </motion.span>
                    </span>
                    {ready && active === li && <SelectionBox tag={l.tag} />}
                  </span>
                </span>
              ))}
            </h1>
          </LayoutGroup>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7 }} className="lead mt-7 max-w-[520px]">
            We help ambitious businesses build powerful brands, create meaningful digital experiences and grow through strategic digital marketing.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7 }} className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact/" size="lg">Let&apos;s Talk</Button>
            <Button href="/work/" size="lg" variant="secondary" icon={<ArrowDown className="h-[18px] w-[18px] -rotate-90" />}>Explore Our Work</Button>
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px] font-semibold text-burgundy" aria-label="What we do">
            {[{ t: "Design", I: PenTool }, { t: "Marketing", I: Megaphone }, { t: "Growth", I: TrendingUp }].map(({ t, I }, i) => (
              <li key={t} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="mr-3 h-4 w-[2px] rounded bg-orange" />}
                <I className="h-4 w-4 text-burgundy-rich" aria-hidden />{t}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div style={{ y: visualY }} className="relative">
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

/** Figma-style selection: bounding box with corner handles + a collaborator cursor tag naming the pillar. */
function SelectionBox({ tag }: { tag: string }) {
  return (
    <motion.span layoutId="hero-selection" aria-hidden className="pointer-events-none absolute -inset-x-[0.14em] -bottom-[0.02em] -top-[0.04em] z-10 rounded-[2px] border-[2px] border-burgundy" transition={{ type: "spring", stiffness: 210, damping: 26 }}>
      {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-left-[5px] -bottom-[5px]", "-right-[5px] -bottom-[5px]"].map((p) => (
        <span key={p} className={`absolute h-2 w-2 border-[1.5px] border-burgundy bg-cream ${p}`} />
      ))}
      <motion.span initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 }} className="absolute -bottom-3 -right-3 flex translate-x-full translate-y-full items-start">
        <svg width="16" height="16" viewBox="0 0 18 18" className="-ml-1 -mt-1 shrink-0"><path d="M1 1l6.2 15.2 2.2-6.4 6.4-2.2z" fill="#FFCC00" stroke="#0A0A0A" strokeWidth="1.2" strokeLinejoin="round" /></svg>
        <span className="mt-2.5 whitespace-nowrap rounded-[6px] rounded-tl-none bg-orange px-2 py-0.5 font-sans text-[12px] font-bold tracking-normal text-charcoal shadow-btn">{tag}</span>
      </motion.span>
    </motion.span>
  );
}
