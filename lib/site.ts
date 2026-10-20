/** Public origin used for metadata and the sitemap. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://badge.daywalker.dev" : "http://localhost:3000");

export const SITE_NAME = "Badgesmith";
export const TAGLINE = "Free README badge generator";
export const DESCRIPTION =
  "Create README badges in seconds. Ten distinctive styles, live GitHub, npm, PyPI and crates.io data, dark mode, sparklines and animation. Free, no signup, served from a global CDN.";
export const KEYWORDS = [
  "badge generator",
  "README badges",
  "GitHub badges",
  "shields.io alternative",
  "markdown badges",
  "SVG badge generator",
  "npm badge",
  "PyPI badge",
  "build status badge",
  "code coverage badge",
  "dark mode badges",
];
