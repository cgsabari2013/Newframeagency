"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GA_ID, OPEN_CONSENT_EVENT, loadAnalytics, readConsent, saveConsent, unloadAnalytics, type Consent } from "@/lib/analytics";

/** Cookie choice + GA4 loader. Renders nothing at all until NEXT_PUBLIC_GA_ID is set. */
export function Analytics() {
  return GA_ID ? <ConsentBanner /> : null;
}

function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (c === "granted") loadAnalytics();
    if (!c) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  const choose = (v: Consent) => {
    saveConsent(v);
    setOpen(false);
    if (v === "granted") loadAnalytics(); else unloadAnalytics();
  };

  const btn = "h-11 flex-1 rounded-full border-[1.5px] border-charcoal bg-cream-soft px-5 font-display text-[14px] font-bold text-charcoal transition-colors hover:bg-charcoal hover:text-cream sm:flex-none";
  return (
    <AnimatePresence>
      {open && (
        <motion.section aria-label="Cookie choice" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: "spring", stiffness: 240, damping: 28 }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[620px] rounded-[22px] border-[1.5px] border-charcoal bg-cream p-5 shadow-offset sm:bottom-5 sm:p-6">
          <p className="text-[15px] leading-relaxed text-charcoal">
            We would like to use Google Analytics cookies to see which pages help visitors. The site works the same if you decline. <Link href="/privacy/" className="font-semibold underline underline-offset-2">Privacy Policy</Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" className={btn} onClick={() => choose("denied")}>Decline</button>
            <button type="button" className={btn} onClick={() => choose("granted")}>Accept</button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

/** Footer link that reopens the choice. Hidden while analytics is off. */
export function CookieSettings({ className = "" }: { className?: string }) {
  if (!GA_ID) return null;
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>Cookie settings</button>;
}
