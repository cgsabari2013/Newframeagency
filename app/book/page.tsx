import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/ContactForms";
import { Reveal } from "@/components/ui/Reveal";
import { consultationTopics } from "@/lib/forms";
import { site, whatsappLink } from "@/lib/site";
import { Send, PhoneCall, CalendarCheck2, Info } from "lucide-react";

export const metadata = pageMeta({
  title: "Book a 1-to-1 Session — Branding & Digital Marketing Consultation",
  description: "Request a personal consultation with NewFrame to discuss your brand, marketing strategy, website or creative requirements.",
  path: "/book/",
});

const steps = [
  { I: Send, t: "Send your request", d: "Pick a topic and your preferred date and time." },
  { I: PhoneCall, t: "We confirm personally", d: "Our team contacts you by email or WhatsApp to confirm a slot." },
  { I: CalendarCheck2, t: "Meet & plan", d: "A focused conversation about your goals and next steps." },
];

export default function BookPage() {
  return (
    <>
      <PageHero eyebrow="1-to-1 session" title="Let's Discuss Your Business Growth." highlight={["Growth."]}
        text="Book a personal consultation with NewFrame to discuss your brand, marketing strategy, website or creative requirements." />
      <section className="pb-24 md:pb-32">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <ol className="relative space-y-4">
              {steps.map(({ I, t, d }, i) => (
                <Reveal key={t} delay={i * 0.08} as="li">
                  <div className="card-offset flex gap-5 bg-cream-soft p-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-burgundy text-cream"><I className="h-5 w-5" aria-hidden /></span>
                    <div><span className="text-[12px] font-bold tracking-[0.16em] text-burgundy-rich">STEP 0{i + 1}</span><h2 className="font-display text-[20px] font-extrabold">{t}</h2><p className="mt-1 text-[15px] text-muted">{d}</p></div>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.3}>
              <div className="mt-8 rounded-2xl border border-burgundy/15 bg-white/70 p-5">
                <p className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-charcoal/80">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-rich" aria-hidden />
                  Online calendar booking isn&apos;t connected yet, so sessions are confirmed manually. Submitting this form sends a request — it does not reserve a time until we confirm it with you.
                </p>
                <p className="mt-4 text-[14px] text-muted">Prefer to chat? <a className="font-bold text-burgundy underline decoration-orange underline-offset-4" href={whatsappLink("Hi NewFrame! I'd like to book a 1-to-1 session.")} target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a></p>
              </div>
              <h2 className="mt-10 text-[13px] font-bold uppercase tracking-[0.16em] !text-burgundy-rich">Topics we can cover</h2>
              <ul className="mt-4 flex flex-wrap gap-2">{consultationTopics.map((t) => <li key={t} className="rounded-full border border-burgundy/15 bg-white/60 px-3.5 py-1.5 text-[13.5px] font-semibold text-burgundy">{t}</li>)}</ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-[28px] border-[1.5px] border-charcoal bg-cream-soft p-6 shadow-[10px_10px_0_0_#FFD400] md:p-10">
              <h2 className="font-display text-[28px] font-extrabold">Request your session</h2>
              <p className="mt-1.5 text-[15px] text-muted">Times are shown in Indian Standard Time (IST).</p>
              <div className="mt-8"><BookingForm /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
