import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { IconData } from "@/lib/icons";

/**
 * Font Awesome glyphs packed by `scripts/fa-pack.mjs` into ./fa-data (or $FA_DATA_DIR).
 * Everything is optional: when the folder is missing, `fa-*` icons simply don't render.
 */
const DIR = process.env.FA_DATA_DIR ?? join(process.cwd(), "fa-data");

interface Meta {
  version: string;
  pro: boolean;
  styles: string[];
}
export interface FaEntry {
  n: string;
  l: string;
  t: string;
  s: string[];
}

let meta: Meta | null | undefined;
let index: (FaEntry & { hay: string })[] | undefined;
const packs = new Map<string, Record<string, (number | string)[]>>();

export function faMeta(): Meta | null {
  if (meta === undefined) {
    try {
      meta = existsSync(join(DIR, "meta.json")) ? (JSON.parse(readFileSync(join(DIR, "meta.json"), "utf8")) as Meta) : null;
    } catch {
      meta = null;
    }
  }
  return meta;
}

function pack(style: string) {
  let p = packs.get(style);
  if (!p) {
    try {
      p = JSON.parse(readFileSync(join(DIR, "svg", `${style}.json`), "utf8"));
    } catch {
      p = {};
    }
    packs.set(style, p!);
  }
  return p!;
}

function toIcon(raw: (number | string)[]): IconData {
  const [w, h, ...paths] = raw as [number, number, ...string[]];
  return { w, h, paths: paths.map((d) => (d.startsWith("~") ? { d: d.slice(1), o: 0.4 } : { d })) };
}

/** `fa-<style>-<name>`, e.g. fa-solid-house, fa-sharp-light-bolt, fa-brands-github. */
export function parseFaSlug(slug: string): { style: string; name: string } | null {
  const m = faMeta();
  if (!m || !slug.startsWith("fa-")) return null;
  const rest = slug.slice(3);
  for (const style of [...m.styles].sort((a, b) => b.length - a.length)) {
    if (rest.startsWith(style + "-")) return { style, name: rest.slice(style.length + 1) };
  }
  return null;
}

export function getFaIcon(slug: string): IconData | undefined {
  const p = parseFaSlug(slug);
  const raw = p && pack(p.style)[p.name];
  return raw ? toIcon(raw) : undefined;
}

function loadIndex() {
  if (!index) {
    try {
      const list = JSON.parse(readFileSync(join(DIR, "index.json"), "utf8")) as FaEntry[];
      index = list.map((e) => ({ ...e, hay: `${e.n} ${e.l.toLowerCase()} ${e.t}` }));
    } catch {
      index = [];
    }
  }
  return index;
}

/** One result per icon name in the requested style. */
export function searchFa(q: string, style: string, page: number, pageSize: number) {
  const needle = q.trim().toLowerCase();
  const hits = loadIndex().filter((e) => e.s.includes(style) && (!needle || e.hay.includes(needle)));
  // Exact and prefix name matches first.
  hits.sort((a, b) => Number(b.n === needle) - Number(a.n === needle) || Number(b.n.startsWith(needle)) - Number(a.n.startsWith(needle)) || a.n.localeCompare(b.n));
  const items = hits.slice((page - 1) * pageSize, page * pageSize).map((e) => {
    const icon = toIcon(pack(style)[e.n]);
    return { slug: `fa-${style}-${e.n}`, label: e.l, ...icon };
  });
  return { total: hits.length, items };
}
