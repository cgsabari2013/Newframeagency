/** @type {import('next').NextConfig} */
const nextConfig = {
  // Server mode (not a static export) so the /api/enquiry lead-capture route can run on Vercel.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // Font files carry a version in their name, so browsers can keep them for a year.
  async headers() {
    return [{ source: "/fonts/:file*.woff2", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
};
export default nextConfig;
