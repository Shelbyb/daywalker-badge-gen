import type { NextRequest } from "next/server";
import { applyOptions, isStyle } from "@/lib/recipe";
import { renderBadge } from "@/lib/render";
import { SOURCES, SourceError, type SourceResult } from "@/lib/sources";

const BASE = {
  "Content-Type": "image/svg+xml; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
};
const OK = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";
const ERR = "public, max-age=60, s-maxage=120";

export async function GET(req: NextRequest, ctx: RouteContext<"/s/[source]/[metric]/[[...args]]">) {
  const { source, metric, args = [] } = await ctx.params;
  const q = req.nextUrl.searchParams;
  const style = q.get("style") ?? "flatplus";
  const src = SOURCES[source];
  if (!src || !isStyle(style)) return new Response("Unknown source or style", { status: 404 });

  let result: SourceResult;
  let ok = true;
  try {
    result = await src.fetch({ metric: decodeURIComponent(metric), args: args.map(decodeURIComponent), query: q });
  } catch (e) {
    ok = false;
    const msg = e instanceof SourceError ? e.message : "unavailable";
    result = { label: metric.replace(/_/g, " "), value: msg.slice(0, 28), color: "#9ca3af" };
  }

  const spec = applyOptions(style, [result.label, result.value], q, result.numeric);
  const [label, value] = spec.segments;
  if (!label.icon && result.icon && ok) label.icon = result.icon;
  if (!value.color && result.color) value.color = result.color;
  if (result.series && !value.series) value.series = result.series;
  return new Response(renderBadge(spec), { headers: { ...BASE, "Cache-Control": ok ? OK : ERR } });
}
