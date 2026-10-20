import type { MetadataRoute } from "next";
import { listIcons } from "@/lib/icons";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const top: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/editor`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/catalogue`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];
  const tools: MetadataRoute.Sitemap = listIcons().map((i) => ({
    url: `${SITE_URL}/catalogue/${i.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));
  return [...top, ...tools];
}
