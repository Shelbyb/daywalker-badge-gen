import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { POPULAR } from "@/lib/catalogue";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const pages = ["", "/editor", "/catalogue", "/boards", ...POPULAR.map((s) => `/catalogue/${s}`)];
  return pages.map((p) => ({ url: base + p }));
}
