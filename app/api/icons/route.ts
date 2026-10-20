import type { NextRequest } from "next/server";
import { faMeta, searchFa } from "@/lib/fa";
import { listIcons } from "@/lib/icons";

const PAGE_SIZE = 60;

/** Icon search for the editor picker: Font Awesome families plus simple-icons brands. */
export function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").slice(0, 40);
  const page = Math.max(1, Math.min(500, Number(req.nextUrl.searchParams.get("page")) || 1));
  const meta = faMeta();
  const families = ["simple", ...(meta?.styles ?? [])];
  const style = req.nextUrl.searchParams.get("style") ?? (meta ? "solid" : "simple");
  if (!families.includes(style)) return Response.json({ error: "unknown style" }, { status: 400 });

  let total: number;
  let items: { slug: string; label: string; w: number; h: number; paths: { d: string; o?: number }[] }[];
  if (style === "simple") {
    const needle = q.trim().toLowerCase();
    const hits = listIcons()
      .filter((i) => !needle || i.title.toLowerCase().includes(needle) || i.slug.includes(needle))
      .sort((a, b) => a.title.localeCompare(b.title));
    total = hits.length;
    items = hits.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((i) => ({ slug: i.slug, label: i.title, w: 24, h: 24, paths: [{ d: i.path }] }));
  } else {
    ({ total, items } = searchFa(q, style, page, PAGE_SIZE));
  }
  return Response.json(
    { total, page, pageSize: PAGE_SIZE, families, fa: meta ? { version: meta.version, pro: meta.pro } : null, items },
    { headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } },
  );
}
