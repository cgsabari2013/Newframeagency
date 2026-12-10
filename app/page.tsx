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

export default function Home() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <IntroPillars />
      <WhySection />
      <ServicesGrid />
      <ProjectsShowcase />
      <Process />
      <Testimonials />
      <BookSession />
      <FinalCTA />
    </>
  );
}
