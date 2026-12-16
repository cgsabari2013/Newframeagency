import { Plus } from "lucide-react";
import type { Faq } from "@/lib/service-pages";
import { SectionHeading } from "./ui/SectionHeading";

/** Visible questions and answers. Native <details>, so every answer is in the HTML and works without JavaScript. */
export function Faqs({ items, title, eyebrow = "Questions", highlight = [], text, className = "" }: {
  items: Faq[]; title: string; eyebrow?: string; highlight?: string[]; text?: string; className?: string;
}) {
  return (
    <section className={`py-24 md:py-32 ${className}`}>
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={eyebrow} title={title} highlight={highlight} text={text} />
        </div>
        <div className="divide-y-[1.5px] divide-charcoal/10 border-y-[1.5px] border-charcoal/10">
          {items.map((f, i) => (
            <details key={f.q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center gap-5 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="flex-1 font-display text-[19px] font-bold leading-snug md:text-[22px]">{f.q}</h3>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-charcoal/20 text-burgundy transition-all duration-300 group-open:rotate-45 group-open:border-orange group-open:bg-orange">
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </summary>
              <p className="max-w-2xl pb-7 pr-4 text-[16px] leading-relaxed text-charcoal/80 md:pr-14">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
