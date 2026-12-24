import { writeMetric } from "@/lib/metrics";
import { allowDistributedRequest, clientKey } from "@/lib/rate-limit";
import { timingSafeEqual, createHash } from "node:crypto";
const valid = /^[a-zA-Z0-9_.-]{1,64}$/;
export async function POST(req: Request, ctx: RouteContext<"/api/metrics/[namespace]/[name]">) {
  if (!await allowDistributedRequest(clientKey(req, "metric-write"), 30, 60_000)) return new Response("Too many requests", { status: 429 });
  const { namespace, name } = await ctx.params; const expected = process.env.METRICS_PUSH_TOKEN; const provided = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!valid.test(namespace) || !valid.test(name)) return new Response("Invalid metric name", { status: 400 });
  const expectedHash = expected && createHash("sha256").update(expected).digest();
  const providedHash = provided && createHash("sha256").update(provided).digest();
  if (!expectedHash || !providedHash || !timingSafeEqual(expectedHash, providedHash)) return new Response("Unauthorized", { status: 401 });
  let body: { label?: unknown; value?: unknown; color?: unknown; numeric?: unknown; series?: unknown; ttl?: unknown }; try { body = await req.json(); } catch { return new Response("Invalid JSON", { status: 400 }); }
  const label = String(body.label ?? "").slice(0, 40); const value = String(body.value ?? "").slice(0, 40); if (!label || !value) return new Response("label and value are required", { status: 400 });
  const ttl = Math.max(60, Math.min(2_592_000, Number(body.ttl) || 86_400)); const color = typeof body.color === "string" && /^#[0-9a-f]{6}$/i.test(body.color) ? body.color : undefined; const numeric = typeof body.numeric === "number" && Number.isFinite(body.numeric) ? body.numeric : undefined; const series = Array.isArray(body.series) ? body.series.filter((n): n is number => typeof n === "number" && Number.isFinite(n)).slice(0, 24) : undefined;
  try { await writeMetric(namespace, name, { label, value, color, numeric, series, updatedAt: new Date().toISOString() }, ttl); return Response.json({ ok: true, namespace, name, ttl }); } catch { return new Response("Metric storage is not configured", { status: 503 }); }
}
