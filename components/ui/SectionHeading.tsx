import { ScrambleText } from "./ScrambleText";
import { SplitWords } from "./SplitWords";
import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title, text, align = "left", tone = "light", highlight = [], as = "h2", className = "" }: {
  eyebrow?: string; title: string; text?: string; align?: "left" | "center"; tone?: "light" | "dark"; highlight?: string[]; as?: "h1" | "h2"; className?: string;
}) {
  const H = as;
  const center = align === "center";
  return (
    <div data-tone={tone} className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <div className={`eyebrow ${center ? "justify-center" : ""} ${tone === "dark" ? "text-orange-glow" : ""}`}>
          <span className="inline-block h-2 w-2 rotate-45 border-[1.5px] border-orange bg-orange" aria-hidden />
          <ScrambleText text={eyebrow} />
        </div>
      )}
      <H className={`h-display mt-4 text-[34px] sm:text-[44px] md:text-[54px] ${tone === "dark" ? "!text-cream" : ""}`}>
        <SplitWords text={title} highlight={highlight} />
      </H>
      {text && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-[17px] leading-relaxed md:text-lg ${tone === "dark" ? "text-cream/75" : "text-muted"} ${center ? "mx-auto" : ""} max-w-2xl`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
