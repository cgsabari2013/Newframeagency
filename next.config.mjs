/** @type {import('next').NextConfig} */
const nextConfig = {
  // Server mode (not a static export) so the /api/enquiry lead-capture route can run on Vercel.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};
export default nextConfig;
