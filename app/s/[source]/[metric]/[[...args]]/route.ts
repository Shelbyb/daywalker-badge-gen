import type { NextRequest } from "next/server";
import { applyOptions, isStyle } from "@/lib/recipe";
import { renderBadge } from "@/lib/render";
import { CACHE, svgResponse } from "@/lib/svg-response";
import { SOURCES, SourceError, type SourceResult } from "@/lib/sources";
import { allowDistributedRequest, clientKey } from "@/lib/rate-limit";
import { logError } from "@/lib/observability";
import { recordBadgeView } from "@/lib/analytics";

const staleResults = new Map<string, { result: SourceResult; at: number }>();
const STALE_MAX_AGE = 24 * 60 * 60_000;

export async function GET(req: NextRequest, ctx: RouteContext<"/s/[source]/[metric]/[[...args]]">) {
  const { source, metric, args = [] } = await ctx.params;
  const q = req.nextUrl.searchParams;
  const style = q.get("style") ?? "flatplus";
  const src = SOURCES[source];
  if (!src || !isStyle(style)) return new Response("Unknown source or style", { status: 404 });
  if (source === "json" && !await allowDistributedRequest(clientKey(req, "json"), 30, 60_000)) return new Response("Too many requests", { status: 429 });

  let result: SourceResult = { label: metric.replace(/_/g, " "), value: "unavailable", color: "#9ca3af" };
  let ok = true;
  try {
    const sourceNames = [source, ...(q.get("fallback") ?? "").split(",").map((x) => x.trim()).filter(Boolean)];
    let lastError: unknown;
    for (const name of sourceNames) { const candidate = SOURCES[name]; if (!candidate) continue; try { result = await candidate.fetch({ metric: decodeURIComponent(metric), args: args.map(decodeURIComponent), query: q }); lastError = undefined; break; } catch (e) { lastError = e; } }
    if (lastError) throw lastError;
    staleResults.set(req.nextUrl.pathname + req.nextUrl.search, { result, at: Date.now() });
    if (staleResults.size > 10_000) staleResults.delete(staleResults.keys().next().value as string);
  } catch (e) {
    ok = false;
    logError("badge.upstream_failed", e, { source, metric });
    const previous = staleResults.get(req.nextUrl.pathname + req.nextUrl.search);
    if (previous && Date.now() - previous.at < STALE_MAX_AGE) { result = { ...previous.result, value: `${previous.result.value}*`, stale: true }; }
    else {
    const msg = e instanceof SourceError ? e.message : "unavailable";
    result = { label: metric.replace(/_/g, " "), value: msg.slice(0, 28), color: "#9ca3af" };
    }
  }
  void recordBadgeView(`${source}:${metric}`, ok).catch(() => {});

  const spec = applyOptions(style, [result.label, result.value], q, result.numeric);
  const [label, value] = spec.segments;
  if (!label.icon && result.icon && ok) label.icon = result.icon;
  if (!value.color && result.color) value.color = result.color;
  if (result.series && !value.series) value.series = result.series;
  return svgResponse(req, renderBadge(spec), ok ? CACHE.live : CACHE.error);
}
