import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Providers } from "@/components/Providers";
import { Analytics } from "@/components/Analytics";

/* Shared defaults only. Canonical, Open Graph URL and robots are set per page in pageMeta(),
   so the 404 page never inherits the homepage's canonical or an "index" directive. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "NewFrame Agency", template: "%s | NewFrame Agency" },
  description: site.description,
  applicationName: "NewFrame Agency",
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#FAFAF8", width: "device-width", initialScale: 1 };

/* Entrance animations start from hidden styles. Without JavaScript nothing would reveal them, so show everything. */
const noJsCss = `[style*="opacity:0"]{opacity:1!important}main [style*="translate"],header [style*="translate"]{transform:none!important}main [style*="clip-path"]{clip-path:none!important}main [style*="height:0"]{height:auto!important}.mask-panel{display:none!important}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <noscript><style dangerouslySetInnerHTML={{ __html: noJsCss }} /></noscript>
      </head>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <Providers>
          <EnquiryProvider>
            <ScrollProgress />
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <CustomCursor />
          </EnquiryProvider>
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
