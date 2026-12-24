import { Resend } from "resend";
import { allowDistributedRequest, clientKey } from "@/lib/rate-limit";
import { logError, logEvent } from "@/lib/observability";
import { featureEnabled } from "@/lib/features";

const MAX_MESSAGE = 5000;
const MAX_BODY_BYTES = 16_384;

export async function POST(req: Request) {
  if (!featureEnabled("contact")) return new Response("Not found", { status: 404 });
  if (!allowDistributedRequest(clientKey(req, "contact"), 5, 10 * 60_000)) return new Response("Too many requests", { status: 429 });
  const contentLength = Number(req.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) return new Response("Payload too large", { status: 413 });
  const form = await req.formData();
  const topic = String(form.get("topic") ?? "Other");
  const email = String(form.get("email") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  const token = String(form.get("turnstileToken") ?? "");
  if (form.get("website")) return new Response("Message rejected", { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 1 || message.length > MAX_MESSAGE || !["Privacy", "Legal", "Security", "Other"].includes(topic)) return new Response("Invalid form", { status: 400 });
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !token) return new Response("Verification required", { status: 400 });
  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ secret, response: token }), signal: AbortSignal.timeout(5000) });
  const result = await verify.json() as { success?: boolean };
  if (!verify.ok || !result.success) return new Response("Verification failed", { status: 400 });
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return new Response("Contact form is not configured", { status: 503 });
  const resend = new Resend(apiKey);
  const sent = await resend.emails.send({ from, to, replyTo: email, subject: `[Badgesmith ${topic}] Contact form message`, text: `Topic: ${topic}\nFrom: ${email}\n\n${message}` });
  if (sent.error) { logError("contact.send_failed", sent.error, { topic }); return new Response("Unable to send message", { status: 502 }); }
  logEvent("contact.sent", { topic });
  return new Response("Message sent", { status: 200 });
}
