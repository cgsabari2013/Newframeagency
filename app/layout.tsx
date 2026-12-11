import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { JsonLd, localBusinessJsonLd } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NewFrame Agency — Digital Marketing & Branding Agency in Pollachi, Coimbatore",
    template: "%s | NewFrame Agency",
  },
  description: site.description,
  applicationName: "NewFrame Agency",
  keywords: [
    "Digital Marketing Agency in Pollachi",
    "Digital Marketing Company in Coimbatore",
    "Branding Agency in Coimbatore",
    "Social Media Marketing Agency",
    "Website Design Company in Pollachi",
    "SEO Services in Coimbatore",
    "Creative Design Agency",
    "Performance Marketing Agency",
  ],
  alternates: { canonical: site.url + "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url + "/",
    siteName: "NewFrame Agency",
    title: "NewFrame Agency — From Idea to Impact",
    description: site.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "NewFrame Agency — From Idea to Impact" }],
  },
  twitter: { card: "summary_large_image", title: "NewFrame Agency — From Idea to Impact", description: site.description, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#FAFAF8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <JsonLd data={localBusinessJsonLd()} />
        <Providers>
          <EnquiryProvider>
            <ScrollProgress />
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <CustomCursor />
          </EnquiryProvider>
        </Providers>
      </body>
    </html>
  );
}
