import { pageMeta, JsonLd, servicesJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ServiceAccordion } from "@/components/ServiceAccordion";
import { Process } from "@/components/home/Process";
import { FinalCTA } from "@/components/home/FinalCTA";
import { EnquiryButton } from "@/components/EnquiryButton";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: "Digital Marketing, Design & Web Services | NewFrame",
  description: "Compare NewFrame's services: branding, SEO, social media, paid ads, UI/UX, websites, motion graphics, video, content and analytics.",
  absoluteTitle: true,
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
