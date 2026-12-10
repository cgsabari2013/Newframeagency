import { PenTool, Heart, Target, Search, Code2, Clapperboard, PenLine, Send, Users, BarChart3 } from "lucide-react";
import type { ServiceIconKey } from "@/lib/services";

const map: Record<ServiceIconKey, { Icon: typeof PenTool; anim: string }> = {
  brand: { Icon: PenTool, anim: "group-hover:animate-[write_.9s_ease-in-out_infinite]" },
  social: { Icon: Heart, anim: "group-hover:animate-[heartbeat_.9s_ease-in-out_infinite]" },
  ads: { Icon: Target, anim: "group-hover:animate-[wiggle_.6s_ease-in-out]" },
  seo: { Icon: Search, anim: "group-hover:animate-[orbit_1.2s_linear_infinite]" },
  web: { Icon: Code2, anim: "group-hover:animate-[hop_.7s_ease-in-out_infinite]" },
  video: { Icon: Clapperboard, anim: "group-hover:animate-[wiggle_.7s_ease-in-out]" },
  content: { Icon: PenLine, anim: "group-hover:animate-[write_.8s_ease-in-out_infinite]" },
  email: { Icon: Send, anim: "group-hover:animate-[sendOff_.9s_ease-in-out]" },
  influencer: { Icon: Users, anim: "group-hover:animate-[hop_.6s_ease-in-out_infinite]" },
  strategy: { Icon: BarChart3, anim: "origin-bottom group-hover:animate-[grow_.6s_ease-out]" },
};

/** Category icon with a category-specific hover motion and a radar "ping" ring. */
export function ServiceIcon({ k, className = "", tile = "bg-cream text-burgundy" }: { k: ServiceIconKey; className?: string; tile?: string }) {
  const { Icon, anim } = map[k];
  return (
    <span className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-xl border-[1.5px] border-current/10 ${tile} ${className}`}>
      <span aria-hidden className="absolute inset-0 rounded-xl border-2 border-orange opacity-0 group-hover:animate-ping2" />
      <Icon className={`h-[22px] w-[22px] ${anim}`} strokeWidth={1.9} aria-hidden />
    </span>
  );
}
