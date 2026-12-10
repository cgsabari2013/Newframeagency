"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Lightbulb, Compass, PenTool, Rocket, Sparkles } from "lucide-react";
import { Button } from "../ui/Button";
import { WhatsAppIcon } from "../ui/BrandIcons";
import { SplitWords } from "../ui/SplitWords";
import { whatsappLink } from "@/lib/site";

const seq = [
  { t: "Idea", I: Lightbulb },
  { t: "Strategy", I: Compass },
  { t: "Design", I: PenTool },
  { t: "Launch", I: Rocket },
  { t: "Impact", I: Sparkles },
];

/** "Launch sequence": a signal runs Idea → Impact, lighting each stage like a progress pipeline. */
export function FinalCTA({ title = "Ready to Build Something Remarkable?", text = "Your next chapter starts with the right creative partner." }: { title?: string; text?: string }) {
  const reduce = useReducedMotion();
  const [k, setK] = useState(reduce ? seq.length - 1 : 0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setK((v) => (v + 1) % (seq.length + 2)), 900);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section className="py-24 md:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-[36px] border-[1.5px] border-charcoal bg-burgundy-deep px-6 py-16 text-center text-white shadow-offset-lg md:px-16 md:py-24">
          <div aria-hidden className="grid-lines absolute inset-0 opacity-30 [filter:invert(1)]" />
          <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-orange/25 blur-[120px]" />
          <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-10 -top-10 h-44 w-44 animate-spin-slow opacity-70 md:h-56 md:w-56">
            <defs><path id="ctaCircle" d="M100 100 m-80 0 a80 80 0 1 1 160 0 a80 80 0 1 1 -160 0" /></defs>
            <text fontSize="15" fontWeight="800" letterSpacing="5" fill="#FAFAF7" fontFamily="Plus Jakarta Sans Variable, sans-serif"><textPath href="#ctaCircle">FROM IDEA TO IMPACT • FROM IDEA TO IMPACT •</textPath></text>
          </svg>

          <ol className="relative mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-y-3" aria-label="Idea to impact">
            {seq.map(({ t, I }, i) => {
              const on = k >= i && k < seq.length + 1;
              return (
                <li key={t} className="flex items-center">
                  <motion.span animate={{ scale: k === i ? 1.08 : 1 }} className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-bold transition-colors duration-300 ${on ? "border-orange bg-orange text-charcoal" : "border-white/20 text-charcoal/70"}`}>
                    <I className="h-3.5 w-3.5" aria-hidden />{t}
                  </motion.span>
                  {i < seq.length - 1 && (
                    <span aria-hidden className="relative mx-1.5 h-[2px] w-5 overflow-hidden rounded bg-white/25 sm:w-8">
                      <span className={`absolute inset-y-0 left-0 bg-white transition-all duration-500 ${k > i && k < seq.length + 1 ? "w-full" : "w-0"}`} />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          <h2 className="h-display relative mx-auto mt-10 max-w-3xl text-[38px] !text-white sm:text-[52px] md:text-[64px]"><SplitWords text={title} /></h2>
          <p className="relative mx-auto mt-5 max-w-xl text-[18px] text-white/85">{text}</p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/contact/" variant="light" size="lg">Start a Project</Button>
            <Button href={whatsappLink("Hi NewFrame! I'd like to start a project.")} variant="dark" size="lg" icon={<WhatsAppIcon className="h-[18px] w-[18px]" />}>Chat on WhatsApp</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
