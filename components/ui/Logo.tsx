import Link from "next/link";

/** Official NewFrame logo assets (cropped from the supplied master artwork, colours untouched). */
export function Logo({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="NewFrame Agency — home" className={`group flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/nf-mark.png" alt="" width={514} height={427} className="h-9 w-auto transition-transform duration-500 group-hover:-rotate-3 md:h-10" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/wordmark.png" alt="NewFrame Agency" width={1015} height={177} className="h-[22px] w-auto md:h-6" />
    </Link>
  );
}

export function LogoFull({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/logo-full.webp" alt="NewFrame Agency — Design, Marketing, Growth. From Idea to Impact." width={720} height={679} className={className} fetchPriority="high" />
  );
}
