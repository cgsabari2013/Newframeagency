"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui/BrandIcons";

/** Fixed WhatsApp button. Slides away while the footer is on screen so it never covers footer links. */
export function WhatsAppFloat() {
  const [hidden, setHidden] = useState(false);
  const [tip, setTip] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { rootMargin: "0px 0px -120px 0px" });
    io.observe(footer);
    const t1 = setTimeout(() => setTip(true), 3500);
    const t2 = setTimeout(() => setTip(false), 9000);
    return () => { io.disconnect(); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="fixed bottom-5 right-4 z-40 flex items-center gap-3 md:bottom-7 md:right-7"
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 30 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.6 }}
          onMouseEnter={() => setTip(true)}
          onMouseLeave={() => setTip(false)}
        >
          <AnimatePresence>
            {tip && (
              <motion.span
                role="tooltip"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="pointer-events-none hidden rounded-full bg-charcoal px-4 py-2 text-[13px] font-semibold text-cream shadow-lift sm:block"
              >
                Let&apos;s Talk
              </motion.span>
            )}
          </AnimatePresence>
          <a
            href={whatsappLink("Hi NewFrame! I'd like to talk about my brand.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with NewFrame on WhatsApp"
            data-cursor="button"
            className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,.7),inset_0_1px_0_rgba(255,255,255,.35)] ring-4 ring-cream transition-transform duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95"
          >
            <span aria-hidden className="absolute inset-0 rounded-full bg-[#25D366] animate-ping2" />
            <WhatsAppIcon className="relative h-7 w-7 transition-transform duration-300 group-hover:-rotate-12" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
