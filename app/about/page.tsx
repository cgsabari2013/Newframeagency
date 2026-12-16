import Link from "next/link";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, MaskReveal } from "@/components/ui/Reveal";
import { Ecosystem } from "@/components/visuals/Ecosystem";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Marquee } from "@/components/ui/Marquee";
import { Button } from "@/components/ui/Button";
import { LogoFull } from "@/components/ui/Logo";
import { Eye, Target, Sparkles, ShieldCheck, Handshake, Lightbulb, HeartHandshake, RefreshCw } from "lucide-react";

export const metadata = pageMeta({
  title: "About NewFrame | Creative & Digital Agency in India",
  description: "Meet NewFrame, a creative and digital marketing agency based in Pollachi, Tamil Nadu. See how we bring design, marketing and technology into one plan.",
  absoluteTitle: true,
  path: "/about/",
});

const together = ["Creative Design", "Brand Building", "Digital Marketing", "Technology", "Strategic Thinking"];
const facts = [
  { t: "What we are", d: "A creative and digital marketing agency." },
  { t: "Based in", d: <>Chinnampalayam, <Link href="/digital-marketing-agency-pollachi/" className="font-semibold text-burgundy underline decoration-orange decoration-2 underline-offset-4">Pollachi</Link>, Coimbatore district, Tamil Nadu, India.</> },
  { t: "What we do", d: "Branding, UI/UX, websites, SEO, social media, paid ads, motion graphics, video, content and analytics." },
  { t: "Who we serve", d: "Businesses in India, the USA, Europe, Saudi Arabia and the other Gulf countries." },
  { t: "Invoicing", d: "Indian rupees (INR) or US dollars (USD)." },
  { t: "Contact", d: <a href={`mailto:${site.email}`} className="break-all font-semibold text-burgundy underline decoration-orange decoration-2 underline-offset-4">{site.email}</a> },
];
const values = [
  { t: "Creativity", d: "Original ideas, crafted with care — never templates.", I: Sparkles },
  { t: "Integrity", d: "Honest advice, transparent work and no inflated promises.", I: ShieldCheck },
  { t: "Collaboration", d: "We work as an extension of your team, not a vendor.", I: Handshake },
  { t: "Innovation", d: "New tools, formats and platforms — used where they truly help.", I: Lightbulb },
  { t: "Commitment", d: "We own the outcome and see every project through.", I: HeartHandshake },
  { t: "Continuous Improvement", d: "Measure, learn and refine — for your brand and for us.", I: RefreshCw },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About NewFrame" title="Creativity Meets Strategy. Strategy Drives Growth." highlight={["Strategy.", "Growth."]}
        text="NewFrame Agency is a creative and digital marketing agency helping businesses establish their identity, strengthen their online presence and unlock new growth opportunities."
        aside={
          <Reveal delay={0.2} className="relative mx-auto w-full max-w-[480px]">
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-[28px] rounded-t-[240px] border-[1.5px] border-charcoal bg-orange" />
            <MaskReveal className="relative aspect-[4/5] rounded-b-[28px] rounded-t-[240px] border-[1.5px] border-charcoal bg-[#FFFFFF]">
              <div className="grid h-full w-full place-items-center p-10 pt-16"><LogoFull className="w-full max-w-[340px]" /></div>
            </MaskReveal>
          </Reveal>
        }
      />

      <section aria-label="What we bring together" className="border-y-[1.5px] border-charcoal bg-orange py-5 text-charcoal">
        <Marquee items={together} baseVelocity={1.6} />
      </section>

      <section className="pt-24 md:pt-32">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="font-display text-[30px] font-extrabold leading-tight md:text-[42px]">NewFrame at a glance</h2>
          <dl className="card-offset divide-y divide-charcoal/10 bg-cream-soft px-6 md:px-8">
            {facts.map((f) => (
              <div key={f.t} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-display text-[16px] font-extrabold text-burgundy">{f.t}</dt>
                <dd className="text-[16px] leading-relaxed text-charcoal/80">{f.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Our approach" title="One team. Every discipline your brand needs." highlight={["Every"]}
              text="Most businesses juggle a designer, a social media freelancer, an ad specialist and a web developer — each with a different brief. NewFrame brings them together." />
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] leading-relaxed text-muted">We bring together creative design, brand building, digital marketing, technology and strategic thinking, so every touchpoint tells the same story — and every rupee of marketing works harder.</p>
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {together.map((t) => <li key={t} className="rounded-full border-[1.5px] border-burgundy/20 bg-white/60 px-4 py-2 text-[14px] font-semibold text-burgundy">{t}</li>)}
              </ul>
            </Reveal>
          </div>
          <Ecosystem />
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container grid gap-6 md:grid-cols-2">
          {[
            { t: "Our Vision", I: Eye, d: "To become a trusted creative and digital growth partner for businesses by creating meaningful brand experiences and impactful digital solutions.", cls: "bg-burgundy text-cream", sub: "text-cream/85" },
            { t: "Our Mission", I: Target, d: "To empower businesses with creative thinking, effective digital strategies and quality execution that help them build stronger brands and achieve sustainable growth.", cls: "bg-cream-peach text-burgundy", sub: "text-charcoal/80" },
          ].map(({ t, I, d, cls, sub }, i) => (
            <Reveal key={t} delay={i * 0.12}>
              <article className={`card-offset group relative h-full overflow-hidden p-8 md:p-12 ${cls}`}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange text-charcoal transition-transform duration-500 group-hover:rotate-12"><I className="h-6 w-6" aria-hidden /></span>
                <h2 className={`mt-8 font-display text-[30px] font-extrabold md:text-[36px] ${i === 0 ? "!text-cream" : ""}`}>{t}</h2>
                <p className={`mt-4 font-display text-[20px] font-semibold leading-snug md:text-[24px] ${sub}`}>“{d}”</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-sand/60 py-24 md:py-32">
        <div className="container">
          <SectionHeading align="center" eyebrow="Core values" title="What we stand for." highlight={["stand"]} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ t, d, I }, i) => (
              <Reveal key={t} delay={(i % 3) * 0.08}>
                <article className="group card-offset h-full bg-cream-soft p-7 hover:-translate-x-1 hover:-translate-y-1 hover:bg-white hover:shadow-offset-lg">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-cream text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-cream"><I className="h-5 w-5" aria-hidden /></span>
                    <span className="font-display text-[44px] font-extrabold leading-none text-burgundy/10 transition-colors group-hover:text-orange/30">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[22px] font-extrabold">{t}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-charcoal py-24 text-cream md:py-32">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-burgundy/60 blur-[120px]" />
        <div className="container relative grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading tone="dark" eyebrow="Why NewFrame?" title="An integrated agency — and why it matters." highlight={["integrated"]} />
          <div className="space-y-8">
            {[
              { h: "One strategy, every channel", p: "Your brand identity, social content, ads, website and SEO are planned together — so your message stays consistent wherever customers meet you." },
              { h: "Faster, smoother execution", p: "Designers, marketers, writers and developers sit in the same conversation. Fewer handovers mean fewer delays and fewer things lost in translation." },
              { h: "Decisions backed by insight", p: "Creative work informs campaigns, and campaign data informs the next round of creative. Each discipline makes the others stronger." },
              { h: "One accountable partner", p: "One point of contact, one plan and one team responsible for moving your business forward — from idea to impact." },
            ].map((b, i) => (
              <Reveal key={b.h} delay={i * 0.08}>
                <div className="flex gap-5 border-b border-cream/10 pb-8">
                  <span className="font-display text-[15px] font-bold tracking-[0.16em] text-orange-glow">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[22px] font-bold !text-cream">{b.h}</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-cream/70">{b.p}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Button href="/services/" variant="light">See What We Do</Button>
          </div>
        </div>
      </section>

      <FinalCTA title="Let's Frame Your Brand's Next Chapter." />
    </>
  );
}
