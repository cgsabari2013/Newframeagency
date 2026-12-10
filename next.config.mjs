/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: deploy the generated `out/` folder to any host (Hostinger, Vercel, Netlify, cPanel).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
