import type { NextRequest } from "next/server";
import { parseRecipe } from "@/lib/recipe";
import { renderBadge } from "@/lib/render";
import { CACHE, svgResponse } from "@/lib/svg-response";

export async function GET(req: NextRequest, ctx: RouteContext<"/b/[style]/[...parts]">) {
  const { style, parts } = await ctx.params;
  const spec = parseRecipe(style, parts, req.nextUrl.searchParams);
  if (!spec) return new Response("Unknown style or empty badge", { status: 404, headers: { "Cache-Control": "public, max-age=60" } });
  return svgResponse(req, renderBadge(spec), CACHE.static);
}
