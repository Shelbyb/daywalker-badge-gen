import { hash } from "@/lib/render/kit";

const BASE = {
  "Content-Type": "image/svg+xml; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
  "Access-Control-Allow-Origin": "*",
  "Cross-Origin-Resource-Policy": "cross-origin",
  Vary: "Accept-Encoding",
};

/** Cache policies. Static badges never change for a given URL, live ones refresh on a schedule. */
export const CACHE = {
  /** /b/…: deterministic. Browsers 1 day, CDN 7 days, serve stale for another week while revalidating. */
  static: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800, stale-if-error=2592000",
  /** /s/…: upstream data. Browsers/README proxies 5 min, CDN 1 hour. */
  live: "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400, stale-if-error=2592000",
  /** Upstream failed: retry soon. */
  error: "public, max-age=60, s-maxage=120",
} as const;

/** SVG response with ETag + 304 support so repeat fetches by READMEs and proxies cost nothing. */
export function svgResponse(req: Request, svg: string, cache: string, status = 200): Response {
  const etag = `W/"${hash(svg)}${svg.length.toString(36)}"`;
  if (req.headers.get("if-none-match") === etag) {
    return new Response(null, { status: 304, headers: { ETag: etag, "Cache-Control": cache } });
  }
  return new Response(svg, { status, headers: { ...BASE, "Cache-Control": cache, ETag: etag } });
}
