"use client";
import { motion } from "framer-motion";

export function FilterTabs({ items, active, onChange, id }: { items: string[]; active: string; onChange: (v: string) => void; id: string }) {
  return (
    <div role="tablist" aria-label="Filter projects by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
      {items.map((c) => {
        const on = c === active;
        return (
          <button key={c} role="tab" aria-selected={on} type="button" onClick={() => onChange(c)}
            className={`relative shrink-0 rounded-full border-[1.5px] px-4 py-2.5 text-[14px] font-semibold transition-colors ${on ? "border-burgundy text-cream" : "border-burgundy/15 bg-white/60 text-charcoal hover:border-burgundy/40"}`}>
            {on && <motion.span layoutId={`filter-${id}`} className="absolute inset-0 rounded-full bg-burgundy" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{c}</span>
          </button>
        );
      })}
    </div>
  );
}
