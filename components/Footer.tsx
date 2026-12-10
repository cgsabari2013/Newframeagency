import Link from "next/link";
import { nav, site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";
import { SocialLinks } from "./ui/SocialLinks";
import { MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";

export function Footer() {
  const footerServices = services.filter((s) => s.footerLabel);
  return (
    <footer id="site-footer" className="relative overflow-hidden bg-charcoal text-cream">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-burgundy/40 blur-[120px]" />
      <div className="container relative pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="NewFrame Agency — home" className="inline-flex rounded-2xl bg-cream px-5 py-4 transition-transform hover:-rotate-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/nf-mark.png" alt="" width={514} height={427} className="h-11 w-auto" loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/wordmark.png" alt="NewFrame Agency" width={1015} height={177} className="ml-3 mt-2.5 h-7 w-auto" loading="lazy" />
            </Link>
            <p className="mt-6 max-w-xs font-display text-2xl font-bold tracking-tight text-cream">From Idea to <span className="text-orange-glow">Impact.</span></p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-cream/60">A creative and digital marketing agency in Pollachi, Coimbatore — open to ambitious brands across India and worldwide.</p>
            <SocialLinks className="mt-6" />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-[13px] font-bold uppercase tracking-[0.16em] !text-orange-glow">Quick Links</h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {[...nav, { href: "/book/", label: "Book a Session" }].map((n) => (
                  <li key={n.href}><Link className="text-cream/75 transition hover:text-white hover:underline hover:decoration-orange hover:underline-offset-4" href={n.href}>{n.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[13px] font-bold uppercase tracking-[0.16em] !text-orange-glow">Services</h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {footerServices.map((s) => (
                  <li key={s.slug}><Link className="text-cream/75 transition hover:text-white hover:underline hover:decoration-orange hover:underline-offset-4" href={`/services/#${s.slug}`}>{s.footerLabel}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[13px] font-bold uppercase tracking-[0.16em] !text-orange-glow">Contact</h2>
              <ul className="mt-5 space-y-4 text-[15px] text-cream/75">
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-glow" aria-hidden />
                    <span>Phone / WhatsApp<br /><span className="whitespace-nowrap font-semibold text-cream">{site.phoneDisplay}</span></span>
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-glow" aria-hidden />
                  {site.email ? <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a> : <span>Email address coming soon</span>}
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-glow" aria-hidden />
                  <address className="not-italic leading-relaxed">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Link href="/contact/" className="group mt-16 flex items-end justify-between gap-6 border-t border-cream/10 pt-10">
          <span className="h-display text-[13vw] leading-[0.9] text-cream/90 transition-colors group-hover:text-orange-glow lg:text-[150px]">Let&apos;s talk.</span>
          <span className="mb-3 grid h-16 w-16 shrink-0 place-items-center rounded-full bg-orange text-white transition-transform duration-500 group-hover:rotate-45 md:h-24 md:w-24">
            <ArrowUpRight className="h-8 w-8 md:h-10 md:w-10" aria-hidden />
          </span>
        </Link>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/10 py-7 pr-20 text-[14px] text-cream/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 NewFrame Agency. All Rights Reserved.</p>
          <ul className="flex gap-6">
            <li><Link href="/terms/" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link href="/privacy/" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
