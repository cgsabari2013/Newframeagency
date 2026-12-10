import { site } from "@/lib/site";
import { InstagramIcon, FacebookIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";

const items = [
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
] as const;

export function SocialLinks({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const base = tone === "dark"
    ? "border-cream/15 text-cream/80 hover:border-orange hover:bg-orange hover:text-charcoal"
    : "border-burgundy/15 text-burgundy hover:border-orange hover:bg-orange hover:text-charcoal";
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {items.map(({ key, label, Icon }) => {
        const href = site.social[key];
        const cls = `grid h-11 w-11 place-items-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${base}`;
        return (
          <li key={key}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`NewFrame on ${label}`} className={cls}><Icon /></a>
            ) : (
              <span role="img" aria-label={`${label} — profile link coming soon`} title={`${label} — coming soon`} className={`${cls} cursor-default opacity-60 hover:translate-y-0`}><Icon /></span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
