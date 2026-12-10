"use client";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Design-tool cursor (desktop, fine pointers only): an orange arrow + trailing "selection" ring.
 * Elements with data-cursor="view" turn the ring into a labelled "View" lens; buttons/links grow it.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "view">("default");
  const [label, setLabel] = useState("View");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 420, damping: 34, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, [role=tab], summary, label");
      if (t?.dataset.cursor === "view") { setMode("view"); setLabel(t.dataset.cursorLabel || "View"); }
      else if (t) setMode("link");
      else setMode("default");
    };
    const leave = () => { x.set(-100); y.set(-100); };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = mode === "view" ? 92 : mode === "link" ? 46 : 30;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${mode === "view" ? "bg-orange text-charcoal" : "border-[1.5px] border-orange/70"}`}
          animate={{ width: size, height: size, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <AnimatePresence>
            {mode === "view" && (
              <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="font-display text-[13px] font-bold">
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.svg className="absolute left-0 top-0" style={{ x, y }} width="18" height="18" viewBox="0 0 18 18">
        <path d="M1 1l6.2 15.2 2.2-6.4 6.4-2.2z" fill={mode === "view" ? "transparent" : "#FFCC00"} stroke="#0A0A0A" strokeWidth="1.2" strokeLinejoin="round" />
      </motion.svg>
    </div>
  );
}
