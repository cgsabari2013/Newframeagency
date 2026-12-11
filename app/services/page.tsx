import { pageMeta, JsonLd, servicesJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ServiceAccordion } from "@/components/ServiceAccordion";
import { Process } from "@/components/home/Process";
import { FinalCTA } from "@/components/home/FinalCTA";
import { EnquiryButton } from "@/components/EnquiryButton";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: "Services — Branding, Social Media, Performance Marketing, SEO & Web Design",
  description: "Explore NewFrame's 10 service categories: branding, social media marketing, performance ads, SEO services in Coimbatore, website design, video, content, email & WhatsApp, influencer marketing and analytics.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd()} />
      <PageHero eyebrow="Our services" title="Everything You Need to Build, Market and Grow." highlight={["Grow."]}
        text="Ten connected service areas — from your first logo to your next lead-generation campaign. Choose one, or let us bring them together into a single growth plan.">
        <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-3">
          <EnquiryButton type="booking">Book a 1-to-1 Session</EnquiryButton>
          <EnquiryButton type="project" variant="secondary">Get a Quote</EnquiryButton>
        </Reveal>
      </PageHero>
      <ServiceAccordion />
      <Process />
      <FinalCTA title="Not Sure Where to Start?" text="Tell us your goals — we'll recommend the right mix of services for your stage of growth." />
    </>
  );
}
