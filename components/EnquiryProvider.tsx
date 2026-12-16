"use client";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { OpenOpts } from "./EnquiryDialog";

const loadDialog = () => import("./EnquiryDialog");
const EnquiryDialog = dynamic(loadDialog, { ssr: false });

const Ctx = createContext<(o: OpenOpts) => void>(() => {});
export const useEnquiry = () => useContext(Ctx);

/** Global enquiry popup: any CTA can open the right form via useEnquiry(). */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [opts, setOpts] = useState<OpenOpts | null>(null);
  const [key, setKey] = useState(0);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Fetch the popup once the visitor first interacts, so it opens without a wait.
  useEffect(() => {
    const warm = () => { void loadDialog(); };
    const events = ["pointerdown", "pointermove", "keydown", "scroll"] as const;
    events.forEach((e) => window.addEventListener(e, warm, { once: true, passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, warm));
  }, []);

  const open = useCallback((o: OpenOpts) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setKey((k) => k + 1);
    setOpts(o);
  }, []);
  const close = useCallback(() => {
    setOpts(null);
    lastFocus.current?.focus?.();
  }, []);

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>{opts && <EnquiryDialog key={key} opts={opts} onClose={close} />}</AnimatePresence>
    </Ctx.Provider>
  );
}
