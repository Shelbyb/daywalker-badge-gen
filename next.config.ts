import type { NextConfig } from "next";

const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'" },
];

const nextConfig: NextConfig = {
  // Self-contained server bundle: small Docker image, fast cold starts on App Platform.
  output: "standalone",
  poweredByHeader: false,
  // Keep the 3,400-icon dataset out of the server bundle; it is traced into the standalone output instead.
  serverExternalPackages: ["simple-icons"],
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
  async headers() {
    return [
      // Badge endpoints set their own (stricter) headers in the route handlers.
      { source: "/((?!b/|s/).*)", headers: [...SECURITY_HEADERS, { key: "X-Frame-Options", value: "SAMEORIGIN" }] },
      { source: "/(b|s)/:path*", headers: SECURITY_HEADERS },
    ];
  },
};

export default nextConfig;
