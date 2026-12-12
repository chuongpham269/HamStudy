import type { NextConfig } from "next";

// No script-src/connect-src CSP: the app embeds YouTube and loads media from
// signed storage URLs, so only directives that can't break those are set.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Microphone is used by AI Speaking; everything else is off.
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), payment=(), usb=(), microphone=(self)" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Old entry points from before the Giải trí / Kỹ năng restructure (308).
  // /courses/[id] needs a database lookup and redirects from its page instead.
  async redirects() {
    return [
      { source: "/courses", destination: "/path", permanent: false },
      // Hidden by the learning path (code kept): films, stories and the free
      // skill catalog. Writing/speaking task pages stay (linked from units).
      { source: "/entertainment/:path*", destination: "/path", permanent: false },
      { source: "/entertainment", destination: "/path", permanent: false },
      { source: "/skills", destination: "/path", permanent: false },
      { source: "/skills/:skill(listening|speaking|reading|writing|grammar)", destination: "/path", permanent: false },
      { source: "/lessons/:path*", destination: "/path", permanent: false },
      { source: "/speaking", destination: "/path", permanent: false },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
