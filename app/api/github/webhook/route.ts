import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

function validSignature(body: string, signature: string | null, secret: string): boolean {
  if (!signature?.startsWith("sha256=")) return false;
  const expected = `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhook not configured", { status: 503 });
  const body = await req.text();
  if (!validSignature(body, req.headers.get("x-hub-signature-256"), secret)) return new Response("Invalid signature", { status: 401 });

  const event = req.headers.get("x-github-event");
  if (event === "workflow_run" || event === "release" || event === "push") {
    const payload = JSON.parse(body) as { repository?: { full_name?: string } };
    const repo = payload.repository?.full_name?.toLowerCase();
    if (repo) revalidateTag(`github:${repo}`, "max");
  }
  return Response.json({ ok: true });
}
