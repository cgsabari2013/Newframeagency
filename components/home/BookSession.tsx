import { Check, CalendarDays } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { EnquiryButton } from "../EnquiryButton";
import { Reveal } from "../ui/Reveal";
import { LeadForm } from "../forms/LeadForm";

export function BookSession() {
  return (
    <section id="book" className="grain relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-burgundy/60 blur-[120px]" />
      <div className="container relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading tone="dark" eyebrow="1-to-1 session" title="Let's Talk About Your Next Big Idea." highlight={["Big", "Idea."]}
            text="Have a business idea, marketing challenge or creative project? Let's connect and explore how NewFrame can help you move forward." />
          <Reveal delay={0.2}>
            <ul className="mt-8 space-y-3 text-[16px] text-cream/80">
              {["A focused conversation about your goals", "Honest recommendations on where to start", "Clear next steps for your brand and marketing"].map((t) => (
                <li key={t} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-orange/20 text-orange-glow"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{t}</li>
              ))}
            </ul>
            <div className="mt-9"><EnquiryButton type="booking" size="lg" icon={<CalendarDays className="h-[18px] w-[18px]" />}>Book Your 1-to-1 Session</EnquiryButton></div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="rounded-[28px] border-[1.5px] border-charcoal bg-cream p-6 text-charcoal shadow-[10px_10px_0_0_#FFD400] md:p-10">
            <h3 className="font-display text-[24px] font-extrabold">Request a consultation</h3>
            <p className="mt-1.5 text-[15px] text-muted">Share a few details — your enquiry comes straight to our team.</p>
            <div className="mt-7">
              <LeadForm formType="consultation" submitLabel="Request a Consultation" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
