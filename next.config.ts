import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Static site: no nonce, so inline scripts (Next runtime) need 'unsafe-inline'.
// Everything else is locked to our own origin. In dev, Next needs eval and
// Vercel Analytics loads its debug scripts from va.vercel-scripts.com.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Kept one day by the browser. Rename the file when a drawing changes.
      ...(isDev ? [] : [{ source: "/scene/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }]),
    ];
  },

  // Send the production *.vercel.app aliases to the custom domain so search engines index a single URL.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "portfolio(-git-main)?-txmy-elios-projects\\.vercel\\.app" }],
        destination: "https://www.tom-doguet.app/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
