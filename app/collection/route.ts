import { svgResponse, CACHE } from "@/lib/svg-response";

/** Stateless collection renderer. The builder passes a base64url encoded JSON list of badge paths. */
export async function GET(req: Request) {
  const url = new URL(req.url); const raw = url.searchParams.get("items");
  if (!raw) return new Response("items required", { status: 400 });
  try {
    const json = Buffer.from(raw, "base64url").toString("utf8"); const items = JSON.parse(json) as Array<{ path?: string; alt?: string }>;
    const safe = items.filter(i => typeof i.path === "string" && /^\/(b|s)\/[\w%.~@/?&=,-]+$/.test(i.path)).slice(0, 24);
    const gap = Math.max(0, Math.min(48, Number(url.searchParams.get("gap") ?? 8))); const width = safe.reduce((n, i) => n + Math.max(40, (i.alt ?? "badge").length * 8 + 24), 0) + gap * Math.max(0, safe.length - 1);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="32" role="img" aria-label="Badge collection"><rect width="100%" height="100%" fill="none"/>${safe.map((i, n) => `<image href="${new URL(i.path!, url.origin).toString()}" x="${n * (width / Math.max(1, safe.length))}" y="0" height="32"/>`).join("")}</svg>`;
    return svgResponse(req, svg, CACHE.live);
  } catch { return new Response("invalid collection", { status: 400 }); }
}
