import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/partners/:path*", destination: "/", permanent: true },
      { source: "/build-with-us/:path*", destination: "/", permanent: true },
      { source: "/personas", destination: "/ugc-content#ai-creators", permanent: true },
      { source: "/personas/:path*", destination: "/ugc-content#ai-creators", permanent: true },
      { source: "/waitlist", destination: "/contact", permanent: true },
      { source: "/waitlist/:path*", destination: "/contact", permanent: true },
      { source: "/packages", destination: "/contact", permanent: true },
      { source: "/packages/:path*", destination: "/contact", permanent: true },
      { source: "/pricing", destination: "/contact", permanent: true },
      { source: "/pricing/:path*", destination: "/contact", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }];
  },
};

export default nextConfig;
