import { createHash, randomBytes } from "node:crypto";
import { pool } from "@/lib/auth-db";
import { allowDistributedRequest, clientKey } from "@/lib/rate-limit";

export async function GET(req: Request) {
  if (!await allowDistributedRequest(clientKey(req, "oauth-connect"), 10, 10 * 60_000)) return new Response("Too many requests", { status: 429 });
  const clientId = process.env.GITHUB_APP_CLIENT_ID;
  const redirect = process.env.GITHUB_OAUTH_REDIRECT_URI;
  if (!clientId || !redirect || !process.env.DATABASE_URL) return new Response("OAuth is not configured", { status: 503 });
  const state = randomBytes(32).toString("base64url");
  await pool.query("DELETE FROM oauth_states WHERE expires_at < now()");
  await pool.query("INSERT INTO oauth_states (state_hash, expires_at) VALUES ($1, now() + interval '10 minutes')", [createHash("sha256").update(state).digest("hex")]);
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirect);
  url.searchParams.set("state", state);
  url.searchParams.set("scope", "read:user");
  return Response.redirect(url);
}
