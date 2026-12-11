"use client";
import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { LeadForm } from "./forms/LeadForm";
import type { FormType } from "@/lib/leads";

type OpenOpts = { type: FormType; service?: string };
const Ctx = createContext<(o: OpenOpts) => void>(() => {});
export const useEnquiry = () => useContext(Ctx);

const COPY: Record<FormType, { title: string; text: string; cta: string }> = {
  consultation: { title: "Request a Consultation", text: "Share a few details and we'll get back to you to arrange a conversation.", cta: "Request a Consultation" },
  booking: { title: "Book a 1-to-1 Session", text: "Choose your preferred date and time — we'll confirm the session with you personally.", cta: "Request My Session" },
  project: { title: "Start a Project", text: "Tell us what you'd like to build. We'll review it and come back with the right next step.", cta: "Send Project Enquiry" },
  service: { title: "Enquire About This Service", text: "Tell us what you need and we'll get back to you with recommendations.", cta: "Send Enquiry" },
  contact: { title: "Send an Enquiry", text: "Tell us about your project.", cta: "Send Enquiry" },
};

/** Global enquiry popup: any CTA can open the right form via useEnquiry(). */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [opts, setOpts] = useState<OpenOpts | null>(null);
  const [key, setKey] = useState(0);
  const lastFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const open = useCallback((o: OpenOpts) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setKey((k) => k + 1);
    setOpts(o);
  }, []);
  const close = useCallback(() => setOpts(null), []);

  useEffect(() => {
    if (!opts) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("input,select,textarea")?.focus(), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panel.current) {
        const els = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([tabindex="-1"]),select,textarea,[tabindex="0"]');
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prev; window.removeEventListener("keydown", onKey); clearTimeout(t); lastFocus.current?.focus?.(); };
  }, [opts, close]);

  const copy = opts ? COPY[opts.type] : null;
  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>
        {opts && copy && (
          <motion.div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Close enquiry form" onClick={close} className="absolute inset-0 cursor-default bg-charcoal/60 backdrop-blur-[3px]" />
            <motion.div
              ref={panel} role="dialog" aria-modal="true" aria-labelledby="enquiry-title"
              initial={{ y: 40, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 30, opacity: 0, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="relative max-h-[92svh] w-full max-w-[760px] overflow-y-auto rounded-t-[28px] border-[1.5px] border-charcoal bg-cream p-6 shadow-[10px_10px_0_0_#FFD400] sm:rounded-[28px] md:p-10"
            >
              <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-charcoal/15 bg-white transition hover:rotate-90 hover:border-charcoal">
                <X className="h-5 w-5" />
              </button>
              <div className="pr-12">
                <span className="eyebrow"><span className="inline-block h-2 w-2 rotate-45 border-[1.5px] border-orange bg-orange" aria-hidden />NewFrame Agency</span>
                <h2 id="enquiry-title" className="mt-3 font-display text-[28px] font-extrabold leading-tight md:text-[34px]">
                  {opts.type === "service" && opts.service ? <>Enquire About <span className="hl">{opts.service}</span></> : copy.title}
                </h2>
                <p className="mt-2 text-[15.5px] text-muted">{copy.text}</p>
              </div>
              <div className="mt-7">
                <LeadForm key={key} formType={opts.type} defaultService={opts.service} submitLabel={copy.cta} onDone={close} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

