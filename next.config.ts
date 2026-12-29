import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2400],
    imageSizes: [96, 160, 256, 384],
    // Add remote hosts here if you later serve photography from a CMS or DAM,
    // e.g. { protocol: "https", hostname: "cdn.sanity.io" }
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
  // Old URLs kept working after the site was reorganised into categories
  async redirects() {
    return [
      { source: "/packages", destination: "/tours", permanent: true },
      { source: "/packages/:slug", destination: "/tours/:slug", permanent: true },
      { source: "/golden-triangle-tours", destination: "/tours?category=golden-triangle-tours", permanent: true },
      { source: "/rajasthan-tours", destination: "/tours?category=rajasthan-tours", permanent: true },
      { source: "/day-tours", destination: "/tours?category=day-tours", permanent: true },
      { source: "/treks", destination: "/tours?type=treks", permanent: true },
      { source: "/aravalli-trek", destination: "/tours?type=treks", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
