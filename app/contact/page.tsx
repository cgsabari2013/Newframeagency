import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForms";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { site, whatsappLink, mapQuery } from "@/lib/site";
import { MapPin, Mail, ArrowUpRight, Navigation } from "lucide-react";

export const metadata = pageMeta({
  title: "Contact — Digital Marketing Agency in Pollachi, Coimbatore",
  description: "Contact NewFrame Agency in Pollachi, Coimbatore for branding, social media marketing, website design, SEO and performance marketing. Chat on WhatsApp or send an enquiry.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="Let's Create Something That Matters." highlight={["Matters."]}
        text="Tell us about your brand, your goals and your timeline. We'll come back with ideas and the right next step." />

      <section className="pb-24 md:pb-32">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            <Reveal>
              <a href={whatsappLink("Hi NewFrame! I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer"
                className="group card-offset flex items-center gap-5 bg-[#25D366] p-6 text-white hover:-translate-x-1 hover:-translate-y-1 hover:shadow-offset-lg">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/20"><WhatsAppIcon className="h-7 w-7" /></span>
                <span className="flex-1"><span className="block text-[13px] font-bold uppercase tracking-[0.14em] text-white/80">WhatsApp</span><span className="block whitespace-nowrap font-display text-[22px] font-extrabold">{site.phoneDisplay}</span></span>
                <ArrowUpRight className="h-6 w-6 transition-transform group-hover:rotate-45" aria-hidden />
              </a>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="card-offset flex items-center gap-5 bg-cream-soft p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cream-peach text-burgundy"><Mail className="h-6 w-6" aria-hidden /></span>
                <span><span className="block text-[13px] font-bold uppercase tracking-[0.14em] text-burgundy-rich">Email</span>
                  {site.email ? <a href={`mailto:${site.email}`} className="font-display text-[19px] font-bold text-burgundy hover:text-burgundy-rich">{site.email}</a> : <span className="font-display text-[18px] font-bold text-burgundy">Coming soon — WhatsApp us meanwhile</span>}
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="card-offset bg-burgundy p-6 text-cream">
                <div className="flex items-start gap-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange-glow"><MapPin className="h-6 w-6" aria-hidden /></span>
                  <div>
                    <span className="block text-[13px] font-bold uppercase tracking-[0.14em] text-orange-glow">NEWFRAME AGENCY</span>
                    <address className="mt-1 not-italic leading-relaxed text-cream/90">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-bold text-orange-glow hover:text-white">
                      <Navigation className="h-4 w-4" aria-hidden /> Get directions
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="pt-2"><span className="text-[13px] font-bold uppercase tracking-[0.14em] text-burgundy-rich">Follow NewFrame</span><SocialLinks tone="light" className="mt-3" /></div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div id="enquiry" className="rounded-[28px] border-[1.5px] border-charcoal bg-cream-soft p-6 shadow-offset-lg md:p-10">
              <h2 className="font-display text-[28px] font-extrabold">Send an enquiry</h2>
              <p className="mt-1.5 text-[15px] text-muted">The more you share, the better we can prepare.</p>
              <div className="mt-8"><ContactForm /></div>
            </div>
          </Reveal>
        </div>

        <div className="container mt-16">
          <Reveal>
            <div className="relative">
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border-[1.5px] border-charcoal bg-orange" />
              <div className="relative overflow-hidden rounded-[28px] border-[1.5px] border-charcoal bg-cream-sand">
                <iframe
                  title="Map showing NewFrame Agency, 2/160 Raju Nagar, Chinnampalayam, Pollachi"
                  src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
                  className="h-[380px] w-full md:h-[460px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
