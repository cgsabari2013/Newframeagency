"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { projects, homeCategories } from "@/lib/projects";
import { SectionHeading } from "../ui/SectionHeading";
import { FilterTabs } from "../FilterTabs";
import { ProjectCard } from "../ProjectCard";
import { Button } from "../ui/Button";
import { Info } from "lucide-react";

export function ProjectsShowcase() {
  const [cat, setCat] = useState("All");
  const list = (cat === "All" ? projects.filter((p) => p.slug !== "packaging-print-collateral") : projects.filter((p) => p.homeCategory === cat)).slice(0, 6);
  return (
    <section className="relative overflow-hidden bg-cream-sand/50 py-24 md:py-32">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading eyebrow="Featured work" title="Creative Work. Real Possibilities." highlight={["Possibilities."]}
            text="Explore how creativity, design and digital strategy come together to create impactful brand experiences." />
          <p className="flex max-w-xs items-start gap-2 rounded-2xl border border-burgundy/15 bg-white/70 p-4 text-[13.5px] leading-snug text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-rich" aria-hidden />
            Sample concepts shown as portfolio placeholders — real client work will replace them as projects are published.
          </p>
        </div>
        <div className="mt-10"><FilterTabs id="home" items={homeCategories} active={cat} onChange={setCat} /></div>

        <motion.div layout className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
                className={i % 2 === 1 ? "md:mt-28" : ""}>
                <ProjectCard p={p} category={p.homeCategory} tall={i % 3 === 0} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="mt-10 text-muted">Projects in this category are coming soon.</p>}
        <div className="mt-20 flex justify-center"><Button href="/work/" variant="dark">See All Work</Button></div>
      </div>
    </section>
  );
}
