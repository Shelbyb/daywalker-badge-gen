import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { logEvent } from "@/lib/observability";

function validSignature(body: string, signature: string | null, secret: string): boolean {
  if (!signature?.startsWith("sha256=")) return false;
  const expected = `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

const MAX_WEBHOOK_BYTES = 256 * 1024;

export async function POST(req: Request) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhook not configured", { status: 503 });
  const length = Number(req.headers.get("content-length"));
  if (Number.isFinite(length) && length > MAX_WEBHOOK_BYTES) return new Response("Payload too large", { status: 413 });
  const body = await req.text();
  if (Buffer.byteLength(body, "utf8") > MAX_WEBHOOK_BYTES) return new Response("Payload too large", { status: 413 });
  if (!validSignature(body, req.headers.get("x-hub-signature-256"), secret)) return new Response("Invalid signature", { status: 401 });

  const event = req.headers.get("x-github-event");
  if (event === "workflow_run" || event === "release" || event === "push") {
    let payload: { repository?: { full_name?: string } };
    try {
      payload = JSON.parse(body) as { repository?: { full_name?: string } };
    } catch {
      return new Response("Invalid JSON", { status: 400 });
    }
    const repo = payload.repository?.full_name?.toLowerCase();
    if (repo && /^[\w.-]+\/[\w.-]+$/.test(repo)) { revalidateTag(`github:${repo}`, "max"); logEvent("github.webhook.revalidated", { event, repo }); }
  }
  return Response.json({ ok: true });
}
