import "server-only";
import { getIcon, listIcons } from "@/lib/icons";
import { specToPath } from "@/lib/recipe";
import { STYLE_IDS, type BadgeSpec, type StyleId } from "@/lib/render/types";

export const PAGE_SIZE = 40;

/** Tools prerendered at build time; every other icon renders on first request. */
export const POPULAR = [
  "typescript", "javascript", "python", "react", "nextdotjs", "nodedotjs", "tailwindcss", "go", "rust", "docker",
  "github", "githubactions", "vercel", "postgresql", "redis", "vuedotjs", "svelte", "linux", "bash", "git",
  "npm", "pnpm", "vite", "eslint", "prettier", "jest", "vitest", "graphql", "kubernetes", "amazonwebservices",
];

export function searchIcons(q: string, page: number) {
  const needle = q.trim().toLowerCase();
  const all = listIcons();
  const hits = needle ? all.filter((i) => i.title.toLowerCase().includes(needle) || i.slug.includes(needle)) : all;
  hits.sort((a, b) => a.title.localeCompare(b.title));
  return { total: hits.length, items: hits.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}

const safe = (t: string) => t.replace(/\//g, "-");

/** One-segment badge: icon + name on the tool's brand colour. */
export function brandBadgePath(slug: string, style: StyleId = "pill"): string | null {
  const icon = getIcon(slug);
  if (!icon) return null;
  const spec: BadgeSpec = { style, segments: [{ text: safe(icon.title), color: "#" + icon.hex, icon: icon.slug }], theme: "auto", animate: "none" };
  return specToPath(spec);
}

/** "built with <tool>" in every style. */
export function stylesFor(slug: string) {
  const icon = getIcon(slug);
  if (!icon) return null;
  return {
    icon,
    variants: STYLE_IDS.map((style) => {
      const spec: BadgeSpec = {
        style,
        segments: [{ text: "built with" }, { text: safe(icon.title), color: "#" + icon.hex, icon: icon.slug }],
        theme: "auto",
        animate: "none",
      };
      return { style, path: specToPath(spec) };
    }),
  };
}
