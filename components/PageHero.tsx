import type { ReactNode } from "react";
import { SectionHeading } from "./ui/SectionHeading";

export function PageHero({ eyebrow, title, text, highlight = [], children, aside }: { eyebrow: string; title: string; text?: string; highlight?: string[]; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-[128px] md:pb-24 md:pt-[160px]">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_20%,#000_10%,transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-20 h-[460px] w-[460px] rounded-full bg-orange/15 blur-[120px]" />
      <div className={`container relative ${aside ? "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div>
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} text={text} highlight={highlight} className="[&_h1]:text-[40px] sm:[&_h1]:text-[56px] lg:[&_h1]:text-[68px]" />
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
