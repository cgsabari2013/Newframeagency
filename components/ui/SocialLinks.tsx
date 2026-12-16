import { site } from "@/lib/site";
import { InstagramIcon, FacebookIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";

/* Each platform keeps its own brand colour, with a white glyph, so it reads on both light and dark sections. */
const items = [
  { key: "instagram", label: "Instagram", aria: "NewFrame on Instagram", Icon: InstagramIcon, color: "radial-gradient(circle at 30% 107%, #FDF497 0%, #FDF497 5%, #FD5949 45%, #D6249F 60%, #285AEB 90%)" },
  { key: "facebook", label: "Facebook", aria: "NewFrame on Facebook", Icon: FacebookIcon, color: "#1877F2" },
  { key: "linkedin", label: "LinkedIn", aria: "NewFrame on LinkedIn", Icon: LinkedinIcon, color: "#0A66C2" },
  { key: "youtube", label: "YouTube", aria: "NewFrame on YouTube", Icon: YoutubeIcon, color: "#FF0000" },
] as const;

export function SocialLinks({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const base = "grid h-11 w-11 place-items-center rounded-full";
  const empty = tone === "dark" ? "border border-cream/15 text-cream/80" : "border border-burgundy/15 text-burgundy";
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {items.map(({ key, label, aria, Icon, color }) => {
        const href = site.social[key];
        return (
          <li key={key}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={aria} style={{ background: color }}
                className={`${base} text-white transition duration-300 hover:-translate-y-1 hover:brightness-110`}><Icon /></a>
            ) : (
              <span role="img" aria-label={`${label} — profile link coming soon`} title={`${label} — coming soon`} className={`${base} ${empty} cursor-default opacity-60`}><Icon /></span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
