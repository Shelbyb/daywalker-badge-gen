/** Public origin used for metadata and the sitemap. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://badge.daywalker.dev" : "http://localhost:3000");
