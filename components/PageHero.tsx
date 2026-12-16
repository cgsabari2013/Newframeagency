import type { ReactNode } from "react";
import { SectionHeading } from "./ui/SectionHeading";

export function PageHero({ eyebrow, title, text, highlight = [], children, aside, breadcrumb }: { eyebrow: string; title: string; text?: string; highlight?: string[]; children?: ReactNode; aside?: ReactNode; breadcrumb?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-[128px] md:pb-24 md:pt-[160px]">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_20%,#000_10%,transparent_70%)]" />
      <div className="container relative">{breadcrumb}</div>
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
