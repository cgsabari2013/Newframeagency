import type { Project, VisualKind } from "@/lib/projects";
import { Play, Heart, Search, ChevronRight, Star } from "lucide-react";

/**
 * Art-directed placeholder mockups for sample portfolio slots — built in code, so nothing is
 * mistaken for real client work. Replace with real project imagery when available.
 */
const tones: Record<Project["tone"], { bg: string; ink: string; accent: string; paper: string }> = {
  burgundy: { bg: "bg-burgundy", ink: "#FAFAF7", accent: "#FFCC00", paper: "#FAFAF7" },
  orange: { bg: "bg-orange", ink: "#FAFAF7", accent: "#0A0A0A", paper: "#FFFFFF" },
  peach: { bg: "bg-cream-peach", ink: "#0A0A0A", accent: "#FFCC00", paper: "#FFFFFF" },
  charcoal: { bg: "bg-charcoal", ink: "#FAFAF7", accent: "#FFCC00", paper: "#FAFAF7" },
  sand: { bg: "bg-cream-sand", ink: "#0A0A0A", accent: "#FFCC00", paper: "#FFFFFF" },
};

export function ProjectVisual({ kind, tone, variant = 0, className = "", label = true }: { kind: VisualKind; tone: Project["tone"]; variant?: number; className?: string; label?: boolean }) {
  const t = tones[tone];
  return (
    <div className={`grain relative h-full w-full overflow-hidden [container-type:inline-size] ${t.bg} ${className}`}>
      <div aria-hidden className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:3.2cqw_3.2cqw]" />
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]" aria-hidden>
        {renderKind(kind, t, variant)}
      </div>
      {label && (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-burgundy backdrop-blur">
          Sample concept
        </span>
      )}
    </div>
  );
}

type T = (typeof tones)[keyof typeof tones];
const frame = "rounded-[1.6cqw] border-[0.3cqw] border-charcoal shadow-[1.2cqw_1.2cqw_0_0_rgba(17,17,17,.9)]";

function renderKind(kind: VisualKind, t: T, v: number) {
  switch (kind) {
    case "brand":
      return (
        <>
          <div className={`absolute left-[8%] top-[16%] h-[62%] w-[46%] ${frame} grid place-items-center`} style={{ background: t.paper }}>
            <div className="text-center">
              <div className="mx-auto grid h-[16cqw] w-[16cqw] place-items-center rounded-full" style={{ background: t.accent }}>
                <span className="font-display text-[9cqw] font-extrabold text-white">{v % 2 ? "b" : "B"}</span>
              </div>
              <div className="mt-[2cqw] font-display text-[4.4cqw] font-extrabold tracking-tight text-burgundy">Brand&nbsp;Mark</div>
              <div className="text-[1.8cqw] font-semibold uppercase tracking-[0.3em] text-muted">Identity system</div>
            </div>
          </div>
          <div className="absolute right-[8%] top-[16%] grid w-[36%] grid-cols-2 gap-[1.6cqw]">
            {[t.accent, "#0A0A0A", "#FAFAF7", "#111111"].map((c) => <span key={c} className="aspect-square rounded-[1.4cqw] border-[0.3cqw] border-charcoal/30" style={{ background: c }} />)}
          </div>
          <div className={`absolute bottom-[10%] right-[10%] w-[34%] rotate-[-8deg] p-[2cqw] transition-transform duration-700 group-hover:rotate-[-3deg] ${frame}`} style={{ background: t.paper }}>
            <span className="block font-display text-[6cqw] font-extrabold leading-none text-burgundy">Aa</span>
            <span className="mt-[1cqw] block h-[1cqw] w-[80%] rounded-full bg-charcoal/40" />
            <span className="mt-[0.8cqw] block h-[1cqw] w-[55%] rounded-full bg-charcoal/20" />
          </div>
        </>
      );
    case "social":
      return (
        <>
          <div className={`absolute left-1/2 top-[8%] h-[96%] w-[40%] -translate-x-1/2 rounded-[4cqw] border-[0.5cqw] border-charcoal bg-white p-[1.6cqw] shadow-[1.4cqw_1.4cqw_0_0_rgba(17,17,17,.9)]`}>
            <div className="mx-auto mb-[1.6cqw] h-[1.2cqw] w-[30%] rounded-full bg-charcoal/80" />
            <div className="flex items-center gap-[1.4cqw] px-[1cqw]">
              <span className="h-[6cqw] w-[6cqw] rounded-full" style={{ background: `linear-gradient(135deg, ${t.accent}, #0A0A0A)` }} />
              <span className="flex-1 space-y-[0.8cqw]"><span className="block h-[1.2cqw] w-[60%] rounded-full bg-charcoal" /><span className="block h-[1cqw] w-[40%] rounded-full bg-charcoal/25" /></span>
            </div>
            <div className="mt-[2cqw] grid grid-cols-3 gap-[0.6cqw]">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="aspect-square rounded-[0.6cqw]" style={{ background: ["#FFCC00", "#0A0A0A", "#FFF6CC", "#FFDD33", "#111111", "#F2F2EF"][(i + v) % 6] }} />
              ))}
            </div>
          </div>
          <div className={`absolute left-[6%] top-[30%] w-[24%] rotate-[-10deg] overflow-hidden transition-transform duration-700 group-hover:-translate-y-[2cqw] ${frame}`} style={{ background: t.paper }}>
            <div className="grid aspect-square place-items-center bg-burgundy"><span className="font-display text-[4cqw] font-extrabold text-cream">1/5</span></div>
            <div className="flex gap-[1cqw] p-[1.4cqw]"><Heart className="h-[3cqw] w-[3cqw] fill-orange text-orange" /><span className="h-[1.2cqw] w-[60%] self-center rounded-full bg-charcoal/20" /></div>
          </div>
          <div className={`absolute right-[6%] top-[46%] w-[24%] rotate-[8deg] overflow-hidden transition-transform duration-700 group-hover:translate-y-[2cqw] ${frame}`} style={{ background: t.paper }}>
            <div className="grid aspect-[9/12] place-items-center" style={{ background: `linear-gradient(160deg, #FFDD33, ${t.accent} 50%, #0A0A0A)` }}><Play className="h-[5cqw] w-[5cqw] fill-white text-white" /></div>
          </div>
        </>
      );
    case "web":
      return (
        <div className={`absolute left-[8%] right-[8%] top-[16%] bottom-[-6%] overflow-hidden ${frame} bg-white`}>
          <div className="flex items-center gap-[0.8cqw] border-b border-charcoal/10 bg-cream px-[2cqw] py-[1.2cqw]">
            {["#FFCC00", "#F5B83D", "#79C27A"].map((c) => <span key={c} className="h-[1.4cqw] w-[1.4cqw] rounded-full" style={{ background: c }} />)}
            <span className="ml-[2cqw] h-[2.4cqw] flex-1 rounded-full bg-white" />
          </div>
          <div className="grid grid-cols-[1.2fr_1fr] gap-[3cqw] p-[4cqw]">
            <div>
              <span className="block h-[1.4cqw] w-[30%] rounded-full" style={{ background: t.accent }} />
              <span className="mt-[2cqw] block font-display text-[5.6cqw] font-extrabold leading-[1.05] tracking-tight text-burgundy">Care that<br />feels close.</span>
              <span className="mt-[2cqw] block h-[1.2cqw] w-[90%] rounded-full bg-charcoal/15" />
              <span className="mt-[1cqw] block h-[1.2cqw] w-[70%] rounded-full bg-charcoal/15" />
              <span className="mt-[3cqw] inline-flex items-center gap-[1cqw] rounded-full px-[3cqw] py-[1.4cqw] text-[1.9cqw] font-bold text-white" style={{ background: t.accent }}>Book a visit <ChevronRight className="h-[2cqw] w-[2cqw]" /></span>
            </div>
            <div className="relative rounded-[2cqw] bg-cream-peach">
              <span className="absolute bottom-0 left-1/2 h-[80%] w-[55%] -translate-x-1/2 rounded-t-full bg-burgundy/80" />
              <span className="absolute left-[8%] top-[10%] flex items-center gap-[0.6cqw] rounded-full bg-white px-[1.6cqw] py-[0.8cqw] text-[1.6cqw] font-bold text-charcoal shadow-soft"><Star className="h-[1.8cqw] w-[1.8cqw] fill-orange text-orange" />Trusted care</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-[2cqw] px-[4cqw]">
            {[0, 1, 2].map((i) => <span key={i} className="h-[10cqw] rounded-[1.4cqw] bg-cream-sand" />)}
          </div>
        </div>
      );
    case "app":
      return (
        <>
          {[0, 1].map((i) => (
            <div key={i} className={`absolute top-[12%] h-[100%] w-[34%] rounded-[4cqw] border-[0.5cqw] border-charcoal bg-cream-soft p-[2cqw] shadow-[1.4cqw_1.4cqw_0_0_#FFCC00] transition-transform duration-700 ${i ? "left-[52%] top-[22%] group-hover:-translate-y-[2cqw]" : "left-[14%] group-hover:translate-y-[2cqw]"}`}>
              <div className="mx-auto mb-[2cqw] h-[1.2cqw] w-[30%] rounded-full bg-charcoal/70" />
              {i === 0 ? (
                <>
                  <span className="block font-display text-[3.6cqw] font-extrabold text-burgundy">Today</span>
                  <div className="mt-[1.4cqw] flex items-center gap-[1cqw] rounded-full bg-white px-[1.6cqw] py-[1cqw] text-[1.6cqw] text-muted"><Search className="h-[2cqw] w-[2cqw]" />Find a class</div>
                  {["Strength", "Yoga flow", "HIIT 30"].map((c, k) => (
                    <div key={c} className={`mt-[1.4cqw] flex items-center justify-between rounded-[1.6cqw] p-[1.6cqw] ${k === 1 ? "bg-orange text-charcoal" : "bg-white text-charcoal"}`}>
                      <span><span className="block text-[2cqw] font-bold">{c}</span><span className="block text-[1.5cqw] opacity-70">7:{k}0 AM</span></span>
                      <ChevronRight className="h-[2.4cqw] w-[2.4cqw]" />
                    </div>
                  ))}
                </>
              ) : (
                <>
                  <div className="grid aspect-[4/3] place-items-center rounded-[2cqw] bg-burgundy"><span className="font-display text-[4cqw] font-extrabold text-cream">Yoga flow</span></div>
                  <div className="mt-[2cqw] grid grid-cols-4 gap-[0.8cqw]">{["M", "T", "W", "T"].map((d, k) => <span key={k} className={`grid aspect-square place-items-center rounded-[1.2cqw] text-[1.8cqw] font-bold ${k === 2 ? "bg-orange text-charcoal" : "bg-white text-charcoal"}`}>{d}</span>)}</div>
                  <div className="mt-[2cqw] rounded-full bg-charcoal py-[1.6cqw] text-center text-[2cqw] font-bold text-cream">Book class</div>
                </>
              )}
            </div>
          ))}
        </>
      );
    case "motion":
      return (
        <>
          <div className="absolute inset-x-[8%] top-[14%] flex items-center justify-between">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="grid aspect-square w-[15%] place-items-center rounded-[1.4cqw] border-[0.3cqw] border-charcoal/70 bg-cream-soft">
                <span className="block bg-burgundy transition-all duration-700" style={{ width: `${30 + i * 8}%`, height: `${30 + i * 8}%`, borderRadius: `${50 - i * 11}%`, transform: `rotate(${i * 22}deg)`, background: i === 4 ? "#FFCC00" : "#0A0A0A" }} />
              </span>
            ))}
          </div>
          <svg viewBox="0 0 100 30" className="absolute inset-x-[8%] top-[42%] w-[84%] overflow-visible" aria-hidden>
            <path d="M0 26 C 30 26, 40 2, 100 2" fill="none" stroke="#111111" strokeWidth="1" strokeDasharray="2 2" />
            <path d="M0 26 C 30 26, 40 2, 100 2" fill="none" stroke="#FAFAF7" strokeWidth="1.6" />
            <circle cx="0" cy="26" r="2" fill="#111111" /><circle cx="100" cy="2" r="2" fill="#111111" />
          </svg>
          <div className={`absolute inset-x-[8%] bottom-[10%] p-[2cqw] ${frame} bg-charcoal`}>
            {[0, 1, 2].map((r) => (
              <div key={r} className="relative mt-[1cqw] h-[3cqw] first:mt-0">
                <span className="absolute inset-y-[35%] left-0 right-0 rounded-full bg-cream/10" />
                {[10 + r * 8, 45 + r * 5, 80 - r * 6].map((x) => <span key={x} className="absolute top-1/2 h-[1.8cqw] w-[1.8cqw] -translate-y-1/2 rotate-45 bg-orange" style={{ left: `${x}%` }} />)}
              </div>
            ))}
            <span className="absolute bottom-[1cqw] top-[1cqw] left-[52%] w-[0.4cqw] bg-white transition-all duration-[1.4s] group-hover:left-[86%]" />
          </div>
        </>
      );
    case "video":
      return (
        <>
          <div className={`absolute left-[7%] top-[18%] aspect-video w-[62%] overflow-hidden ${frame} bg-black`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,#FFDD33,#0A0A0A_55%,#000000)]" />
            <span className="absolute left-[18%] top-[30%] h-[40%] w-[22%] rounded-[1cqw] bg-cream/80 shadow-[0_0_6cqw_rgba(255,221,51,.8)]" />
            <span className="absolute inset-0 grid place-items-center"><span className="grid h-[9cqw] w-[9cqw] place-items-center rounded-full bg-white/90 transition-transform duration-500 group-hover:scale-110"><Play className="ml-[0.6cqw] h-[4cqw] w-[4cqw] fill-burgundy text-burgundy" /></span></span>
            <span className="absolute inset-x-[4%] bottom-[6%] h-[0.8cqw] rounded-full bg-white/30"><span className="block h-full w-[38%] rounded-full bg-orange transition-all duration-[1.4s] group-hover:w-[78%]" /></span>
          </div>
          <div className={`absolute bottom-[8%] right-[8%] aspect-[9/16] w-[24%] overflow-hidden ${frame} bg-black`}>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#FFCC00,#0A0A0A)]" />
            <span className="absolute inset-x-[10%] bottom-[10%] font-display text-[3cqw] font-extrabold leading-tight text-white">Vertical cut</span>
          </div>
          <div className="absolute bottom-[12%] left-[7%] flex w-[56%] gap-[1cqw]">
            {[30, 18, 26, 26].map((w, i) => <span key={i} className="h-[5cqw] rounded-[0.8cqw] border-[0.25cqw] border-charcoal/40" style={{ width: `${w}%`, background: ["#FFCC00", "#FAFAF7", "#0A0A0A", "#FFDD33"][i] }} />)}
          </div>
        </>
      );
    case "ads":
      return (
        <>
          <div className={`absolute left-[7%] top-[18%] w-[38%] overflow-hidden ${frame} bg-white`}>
            <div className="grid aspect-square place-items-center bg-burgundy p-[3cqw] text-center"><span className="font-display text-[5cqw] font-extrabold leading-[1.05] text-cream">Learn a skill<br />in 8 weeks</span></div>
            <div className="flex items-center justify-between p-[1.8cqw]"><span className="text-[1.6cqw] font-bold text-muted">Sponsored</span><span className="rounded-full bg-orange px-[2cqw] py-[0.8cqw] text-[1.6cqw] font-bold text-charcoal">Sign up</span></div>
          </div>
          <div className={`absolute right-[9%] top-[10%] aspect-[9/16] w-[26%] overflow-hidden ${frame} transition-transform duration-700 group-hover:-rotate-3`} style={{ background: "linear-gradient(170deg,#FFDD33,#FFCC00 45%,#0A0A0A)" }}>
            <div className="absolute inset-x-[8%] top-[8%] h-[1cqw] rounded-full bg-white/40"><span className="block h-full w-1/2 rounded-full bg-white" /></div>
            <span className="absolute inset-x-[10%] top-[30%] font-display text-[4cqw] font-extrabold leading-tight text-white">Hook&nbsp;B</span>
            <span className="absolute inset-x-[10%] bottom-[8%] rounded-full bg-white py-[1.2cqw] text-center text-[1.7cqw] font-bold text-burgundy">Learn more</span>
          </div>
          <div className={`absolute bottom-[8%] left-[7%] right-[9%] flex items-center justify-between p-[2cqw] ${frame} bg-cream-soft`}>
            <span className="font-display text-[3cqw] font-extrabold text-burgundy">Hook A · Hook B · Hook C</span>
            <span className="rounded-full bg-charcoal px-[2.4cqw] py-[1cqw] text-[1.7cqw] font-bold text-cream">A/B test</span>
          </div>
        </>
      );
    case "print":
    default:
      return (
        <>
          {[0, 1, 2].map((i) => (
            <div key={i} className={`absolute bottom-[14%] w-[22%] transition-transform duration-700 ${["group-hover:-translate-y-[1cqw]", "group-hover:-translate-y-[3cqw]", "group-hover:-translate-y-[2cqw]"][i]}`} style={{ left: `${10 + i * 25}%`, height: `${46 + (i % 2) * 10}%` }}>
              <div className={`h-full ${frame} flex flex-col items-center justify-center p-[1.6cqw]`} style={{ background: ["#FFCC00", "#0A0A0A", "#FAFAF7"][i] }}>
                <span className="grid h-[8cqw] w-[8cqw] place-items-center rounded-full bg-white/85"><span className="h-[4cqw] w-[4cqw] rounded-t-full bg-[#79a66a]" /></span>
                <span className={`mt-[1.6cqw] font-display text-[2.8cqw] font-extrabold ${i === 2 ? "text-burgundy" : "text-white"}`}>Organic</span>
                <span className={`mt-[0.6cqw] h-[0.8cqw] w-[60%] rounded-full ${i === 2 ? "bg-burgundy/30" : "bg-white/40"}`} />
              </div>
            </div>
          ))}
          <div className={`absolute right-[6%] top-[12%] w-[18%] rotate-[10deg] p-[1.6cqw] ${frame} bg-white`}>
            <span className="block aspect-[3/4] rounded-[1cqw] bg-cream-peach" />
            <span className="mt-[1cqw] block h-[1cqw] rounded-full bg-charcoal/30" />
          </div>
        </>
      );
  }
}
