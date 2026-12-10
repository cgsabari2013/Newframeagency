"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site, whatsappLink } from "@/lib/site";
import { Logo } from "./ui/Logo";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { Calendar } from "lucide-react";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

export function Header() {
  const path = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-burgundy px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-cream/80 shadow-[0_1px_0_rgba(17,17,17,.08)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent"}`}
      >
        <div className={`container flex items-center justify-between gap-4 transition-[height] duration-500 ${scrolled ? "h-[68px]" : "h-[84px]"}`}>
          <Logo onClick={() => setOpen(false)} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-burgundy/10 bg-white/50 p-1.5 backdrop-blur">
              {nav.map((n) => {
                const active = isActive(path, n.href);
                return (
                  <li key={n.href} className="relative">
                    {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full border-[1.5px] border-burgundy bg-cream" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <Link href={n.href} aria-current={active ? "page" : undefined} className={`relative block rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors ${active ? "text-burgundy" : "text-charcoal/75 hover:text-burgundy"}`}>
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Button href="/book/" size="sm" icon={<Calendar className="h-4 w-4" />}>Book a Session</Button>
            </div>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-burgundy/20 bg-white/60 lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <motion.span className="absolute h-[2px] w-5 rounded bg-burgundy" animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -5 }} transition={{ duration: 0.35 }} />
              <motion.span className="absolute h-[2px] w-5 rounded bg-burgundy" animate={open ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }} transition={{ duration: 0.25 }} />
              <motion.span className="absolute h-[2px] w-5 rounded bg-burgundy" animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 5 }} transition={{ duration: 0.35 }} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-cream pt-[96px] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.77, 0, 0.18, 1] }}
          >
            <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
            <nav aria-label="Mobile" className="container relative flex-1 overflow-y-auto">
              <ul className="divide-y divide-burgundy/10 border-y border-burgundy/10">
                {[...nav, { href: "/book/", label: "Book a Session" }].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}>
                    <Link href={n.href} onClick={() => setOpen(false)} className={`flex items-center justify-between py-4 font-display text-[30px] font-extrabold tracking-tight ${isActive(path, n.href) ? "text-burgundy-rich" : "text-burgundy"}`}>
                      {n.label}
                      <span className="font-sans text-sm font-semibold text-muted">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-8 flex flex-col gap-3 pb-10">
                <a href={whatsappLink("Hi NewFrame! I'd like to talk about a project.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold text-burgundy">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-5 w-5" /></span>
                  WhatsApp {site.phoneDisplay}
                </a>
                <p className="text-sm text-muted">{site.tagline}</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
