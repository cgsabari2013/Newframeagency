"use client";
import { motion } from "framer-motion";

/** Word-by-word masked rise, used for section titles. */
export function SplitWords({ text, className = "", delay = 0, highlight = [] as string[] }: { text: string; className?: string; delay?: number; highlight?: string[] }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => {
        const clean = w.replace(/[.,!?]/g, "");
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block ${highlight.includes(clean) ? "text-orange" : ""}`}
              initial={{ y: "105%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.75, delay: delay + i * 0.055, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </span>
  );
}
