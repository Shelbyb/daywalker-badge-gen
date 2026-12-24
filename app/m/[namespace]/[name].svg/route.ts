import type { NextRequest } from "next/server";
import { readMetric } from "@/lib/metrics";
import { renderBadge } from "@/lib/render";
import { svgResponse, CACHE } from "@/lib/svg-response";
import { applyOptions } from "@/lib/recipe";
export async function GET(req: NextRequest, ctx: RouteContext<"/m/[namespace]/[name].svg">) { const { namespace, name } = await ctx.params; try { const metric = await readMetric(namespace, name.replace(/\.svg$/, "")); if (!metric) return new Response("Metric not found", { status: 404 }); const spec = applyOptions("flatplus", [metric.label, metric.value], req.nextUrl.searchParams, metric.numeric); if (metric.color) spec.segments[1].color = metric.color; if (metric.series) spec.segments[1].series = metric.series; return svgResponse(req, renderBadge(spec), CACHE.live); } catch { return new Response("Metric storage is not configured", { status: 503 }); } }
