import "server-only";
import * as si from "simple-icons";

interface Icon {
  slug: string;
  title: string;
  path: string;
  hex: string;
}

let bySlug: Map<string, Icon> | undefined;

function index(): Map<string, Icon> {
  if (!bySlug) {
    bySlug = new Map();
    for (const v of Object.values(si)) {
      const i = v as Icon;
      if (i && typeof i === "object" && "slug" in i && "path" in i) bySlug.set(i.slug, i);
    }
  }
  return bySlug;
}

export function getIcon(slug: string): Icon | undefined {
  return index().get(slug.toLowerCase());
}

export function listIcons(): Icon[] {
  return [...index().values()];
}
