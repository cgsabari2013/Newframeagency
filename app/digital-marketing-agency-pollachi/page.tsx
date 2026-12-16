import Link from "next/link";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { mapQuery, site } from "@/lib/site";
import type { Faq } from "@/lib/service-pages";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faqs } from "@/components/Faqs";
import { EnquiryButton } from "@/components/EnquiryButton";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PATH = "/digital-marketing-agency-pollachi/";

export const metadata = pageMeta({
  title: "Digital Marketing Agency in Pollachi | NewFrame",
  description: "A digital marketing and design agency based in Chinnampalayam, Pollachi. Branding, websites, local SEO, social media and ads for local businesses.",
  path: PATH,
  absoluteTitle: true,
});

const sectors = [
  { t: "Coconut, coir and farm produce", d: "Buyers outside the district cannot see your quality in person. Clear product photos, specifications and an enquiry form help a trader in another state, or another country, take you seriously." },
  { t: "Homestays and travel", d: "Visitors heading to Aliyar, Topslip and Valparai plan on their phones. They need a mobile-friendly site, recent photos, directions and an easy way to ask about dates." },
  { t: "Shops and showrooms", d: "People search nearby, check photos and opening hours, then visit. An accurate Google Business Profile often matters more than a large website." },
  { t: "Clinics, schools and services", d: "Parents and patients compare before they call. Pages that explain services, people, timings and location answer their questions early." },
];

const start = [
  { href: "/services/seo/", t: "Local SEO", d: "Get your Google Business Profile, business details and key pages in order, so people nearby can find you." },
  { href: "/services/website-design-development/", t: "A clear website", d: "A fast, mobile-first site that explains what you do and collects enquiries day and night." },
  { href: "/services/social-media-marketing/", t: "Social media", d: "Regular posts and Reels that show your real work, place and products." },
  { href: "/services/performance-marketing/", t: "Local ads", d: "Meta and Google campaigns limited to the towns you serve, so budget is not spent on people who cannot visit." },
  { href: "/services/branding-creative-design/", t: "Branding and packaging", d: "A logo, signboard, label or pack that looks right beside larger brands." },
  { href: "/services/video-editing/", t: "Video", d: "Edited Reels, product videos and event highlights from footage you already have." },
];

const faqs: Faq[] = [
  { q: "Where is NewFrame Agency located?", a: "Our address is 2/160 Raju Nagar, Chinnampalayam, Pollachi, Coimbatore, Tamil Nadu 642003. Please contact us to arrange a time before you travel." },
  { q: "Do you only work with businesses in Pollachi?", a: "No. Pollachi is our base. We also offer our services to businesses in Coimbatore, the rest of India, the USA, Europe and the Gulf, and manage that work online." },
  { q: "Does a small local business need a website?", a: "Not always on day one. If most customers come from nearby, start with a complete Google Business Profile and good photos. A website becomes worthwhile when you need to explain your services, show products, take enquiries or reach buyers outside the area." },
  { q: "Should my content be in Tamil or English?", a: "Choose the language your customers use when they search and ask questions. Many local businesses need both, such as Tamil for social posts and English for product or export pages. We plan this with you before creating content." },
  { q: "How do I get a quote?", a: "Send an enquiry with your service, goal and approximate budget. We will reply by email, ask for any missing details and prepare a written proposal." },
];

export default function PollachiPage() {
  return (
    <>
      <PageHero
        breadcrumb={<Breadcrumbs items={[{ name: "Digital Marketing Agency in Pollachi", path: PATH }]} className="mb-7" />}
        eyebrow="Based in Pollachi" title="A Digital Marketing Agency in Pollachi." highlight={["Pollachi"]}
        text="NewFrame Agency is based in Chinnampalayam, Pollachi. We help local businesses get found online, look professional and reach customers well beyond the town."
        aside={
          <Reveal delay={0.2}>
            <div className="card-offset bg-burgundy p-7 text-cream md:p-9">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-orange-glow"><MapPin className="h-6 w-6" aria-hidden /></span>
              <p className="mt-6 font-display text-[22px] font-extrabold">NewFrame Agency</p>
              <address className="mt-2 not-italic leading-relaxed text-cream/85">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-orange-glow hover:text-white"><Navigation className="h-4 w-4" aria-hidden /> Get directions</a>
            </div>
          </Reveal>
        }
      >
        <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-3">
          <EnquiryButton type="project">Send an Enquiry</EnquiryButton>
          <EnquiryButton type="booking" variant="secondary">Book a 1-to-1 Session</EnquiryButton>
        </Reveal>
      </PageHero>

      <section className="border-y-[1.5px] border-charcoal bg-cream-soft py-24 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Local businesses" title="What Pollachi Businesses Need Online" highlight={["Online"]}
            text="A coconut exporter, a homestay and a dental clinic share a town, but not a customer. The right starting point depends on how people choose you." />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {sectors.map((s, i) => (
              <Reveal key={s.t} delay={(i % 2) * 0.08}>
                <article className="card-offset h-full bg-cream p-7 md:p-8">
                  <h3 className="font-display text-[22px] font-extrabold md:text-[26px]">{s.t}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-charcoal/80">{s.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container">
          <SectionHeading eyebrow="Where to start" title="Choose the First Step, Not Everything" highlight={["First", "Step"]}
            text="Most businesses do not need every service at once. These are the usual places to begin." />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {start.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group card-offset flex h-full flex-col bg-cream-soft p-7 hover:-translate-x-1 hover:-translate-y-1 hover:bg-white hover:shadow-offset-lg">
                  <span className="flex items-start justify-between gap-4 font-display text-[22px] font-extrabold text-burgundy">{s.t}<ArrowUpRight className="mt-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:rotate-45" aria-hidden /></span>
                  <span className="mt-2 text-[15.5px] leading-relaxed text-muted">{s.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faqs items={faqs} title="Questions From Local Businesses" highlight={["Local"]} className="border-t-[1.5px] border-charcoal/10 bg-cream-soft" />
      <FinalCTA title="Let's Grow Your Business From Pollachi." text="Tell us what you sell and who you want to reach." />
    </>
  );
}
