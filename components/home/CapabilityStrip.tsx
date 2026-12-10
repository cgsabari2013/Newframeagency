import { Marquee } from "../ui/Marquee";
import { capabilities } from "@/lib/services";

export function CapabilityStrip() {
  return (
    <div className="overflow-x-clip py-3">
    <section aria-label="Capabilities" className="relative z-10 -rotate-[1.2deg] scale-[1.03] border-y-[1.5px] border-charcoal bg-burgundy-deep py-5 text-cream md:py-6">
      <Marquee items={capabilities} />
    </section>
    </div>
  );
}
