import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

// Next.js adds the noindex tag to 404 responses itself; no canonical is set on purpose.
export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you were looking for has moved or does not exist.",
};

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden pt-24 text-center">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container relative">
        <div className="relative mx-auto inline-block">
          <span className="h-display block text-[120px] text-burgundy md:text-[180px]">404</span>
          <span aria-hidden className="absolute -inset-x-4 inset-y-2 border-2 border-dashed border-orange" />
        </div>
        <h1 className="mt-6 font-display text-[32px] font-extrabold">This frame is empty.</h1>
        <p className="lead mx-auto mt-3 max-w-md">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Button href="/">Back to Home</Button><Button href="/services/" variant="secondary">Our Services</Button><Button href="/contact/" variant="secondary">Contact Us</Button></div>
      </div>
    </section>
  );
}
