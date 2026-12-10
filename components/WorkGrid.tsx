"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { projects, workCategories } from "@/lib/projects";
import { FilterTabs } from "./FilterTabs";
import { ProjectCard } from "./ProjectCard";

export function WorkGrid() {
  const [cat, setCat] = useState("All Projects");
  const list = cat === "All Projects" ? projects : projects.filter((p) => p.workCategory === cat);
  return (
    <section className="pb-24 md:pb-32">
      <div className="container">
        <FilterTabs id="work" items={workCategories} active={cat} onChange={setCat} />
        <motion.div layout className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                className={i % 2 === 1 ? "md:mt-24" : ""}>
                <ProjectCard p={p} category={p.workCategory} tall={i % 3 === 0} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="mt-10 rounded-2xl border border-dashed border-burgundy/25 p-8 text-center text-muted">Projects in this category are coming soon.</p>}
      </div>
    </section>
  );
}
