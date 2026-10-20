import type { MetadataRoute } from "next";
import { POPULAR } from "@/lib/catalogue";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const pages = ["", "/editor", "/catalogue", "/boards", ...POPULAR.map((s) => `/catalogue/${s}`)];
  return pages.map((p) => ({ url: base + p }));
}
