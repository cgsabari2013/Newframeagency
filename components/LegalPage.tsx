import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-[128px] md:pt-[160px]">
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_20%,#000_10%,transparent_70%)]" />
        <div className="container relative">
          <span className="eyebrow">Legal</span>
          <h1 className="h-display mt-4 text-[40px] sm:text-[56px]">{title}</h1>
          <p className="lead mt-4 max-w-2xl">{intro}</p>
          <p className="mt-3 text-[14px] text-muted">Last updated: {updated}</p>
          <div role="note" className="mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border-[1.5px] border-orange/40 bg-orange/5 p-4 text-[14.5px] leading-relaxed text-charcoal">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-burgundy-rich" aria-hidden />
            <span><strong>Draft for review:</strong> this document is a general template written for an Indian digital agency. It should be reviewed by a qualified legal professional and adapted to NewFrame&apos;s actual practices before publication. It is not legal advice.</span>
          </div>
        </div>
      </section>
      <section className="pb-24 md:pb-32">
        <div className="container grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <ol className="sticky top-28 space-y-1.5 border-l-2 border-burgundy/10 pl-4 text-[14px]">
              {sections.map((s, i) => <li key={s.id}><a href={`#${s.id}`} className="block py-0.5 text-muted transition hover:text-burgundy-rich"><span className="mr-2 text-orange/70">{String(i + 1).padStart(2, "0")}</span>{s.title}</a></li>)}
            </ol>
          </nav>
          <div className="legal max-w-3xl">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2><span className="mr-3 text-burgundy-rich">{String(i + 1).padStart(2, "0")}</span>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
