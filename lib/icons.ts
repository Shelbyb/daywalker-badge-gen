import "server-only";
import * as si from "simple-icons";
import { getFaIcon } from "@/lib/fa";

/** Any icon the renderer can draw: SVG viewBox size plus one or more filled paths. */
export interface IconData {
  w: number;
  h: number;
  paths: { d: string; /** Opacity for duotone secondary layers. */ o?: number }[];
}

interface SimpleIcon {
  slug: string;
  title: string;
  path: string;
  hex: string;
}

let bySlug: Map<string, SimpleIcon> | undefined;

function index(): Map<string, SimpleIcon> {
  if (!bySlug) {
    bySlug = new Map();
    for (const v of Object.values(si)) {
      const i = v as SimpleIcon;
      if (i && typeof i === "object" && "slug" in i && "path" in i) bySlug.set(i.slug, i);
    }
  }
  return bySlug;
}

/** simple-icons brand lookup (used by the catalogue for titles and colours). */
export function getIcon(slug: string): SimpleIcon | undefined {
  return index().get(slug.toLowerCase());
}

export function listIcons(): SimpleIcon[] {
  return [...index().values()];
}

/**
 * Resolves an icon slug. Font Awesome comes first: `fa-<style>-<name>`, `fa-<name>` or a bare name.
 * Legacy simple-icons slugs (existing badge URLs) are the fallback.
 */
export function resolveIcon(slug: string): IconData | undefined {
  const fa = getFaIcon(slug);
  if (fa || slug.startsWith("fa-")) return fa;
  const i = getIcon(slug);
  return i ? { w: 24, h: 24, paths: [{ d: i.path }] } : undefined;
}
