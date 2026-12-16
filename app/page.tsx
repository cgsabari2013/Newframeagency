import { pageMeta, JsonLd, websiteJsonLd } from "@/lib/seo";
import { homeFaqs } from "@/lib/home-faqs";
import { Hero } from "@/components/home/Hero";
import { CapabilityStrip } from "@/components/home/CapabilityStrip";
import { IntroPillars } from "@/components/home/IntroPillars";
import { WhySection } from "@/components/home/WhySection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { ProjectsShowcase } from "@/components/home/ProjectsShowcase";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { BookSession } from "@/components/home/BookSession";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Faqs } from "@/components/Faqs";

export const metadata = pageMeta({
  title: "Digital Marketing & Design Agency in India | NewFrame",
  description: "NewFrame is a creative and digital marketing agency in India offering branding, websites, SEO, paid ads, social media, motion graphics and video.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <Hero />
      <CapabilityStrip />
      <IntroPillars />
      <WhySection />
      <ServicesGrid />
      <ProjectsShowcase />
      <Process />
      <Testimonials />
      <Faqs items={homeFaqs} eyebrow="Good to know" title="Questions Clients Ask Us First" highlight={["First"]} />
      <BookSession />
      <FinalCTA />
    </>
  );
}
