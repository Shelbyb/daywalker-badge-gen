import type { NextRequest } from "next/server";
import { parseRecipe } from "@/lib/recipe";
import { renderBadge } from "@/lib/render";

const HEADERS = {
  "Content-Type": "image/svg+xml; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
};

export async function GET(req: NextRequest, ctx: RouteContext<"/b/[style]/[...parts]">) {
  const { style, parts } = await ctx.params;
  const spec = parseRecipe(style, parts, req.nextUrl.searchParams);
  if (!spec) return new Response("Unknown style or empty badge", { status: 404 });
  return new Response(renderBadge(spec), { headers: HEADERS });
}
