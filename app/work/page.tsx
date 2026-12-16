import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { WorkGrid } from "@/components/WorkGrid";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Info } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: "Design & Marketing Concept Work | NewFrame",
  description: "Explore NewFrame's sample concepts across branding, websites, UI/UX, social media, motion graphics, video and advertising.",
  absoluteTitle: true,
  path: "/work/",
});

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Our work" title="Ideas, Framed With Purpose." highlight={["Purpose."]}
        text="Branding, campaigns, websites and motion — explore how strategy and creativity come together across every format.">
        <Reveal delay={0.3}>
          <p className="mt-8 flex max-w-xl items-start gap-2.5 rounded-2xl border border-burgundy/15 bg-white/70 p-4 text-[14px] leading-snug text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-rich" aria-hidden />
            The projects below are clearly-labelled sample concepts that show our approach. They will be replaced with real client work and verified results as projects are published.
          </p>
        </Reveal>
      </PageHero>
      <h2 className="sr-only">Sample projects</h2>
      <WorkGrid />
      <FinalCTA title="Your Project Could Be Next." text="Let's create work that your customers remember." />
    </>
  );
}
