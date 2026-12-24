import { createHash, randomBytes } from "node:crypto";
import { pool } from "@/lib/auth-db";
import { encrypt } from "@/lib/auth-crypto";
import { hashSessionToken } from "@/lib/auth-session";
import { allowDistributedRequest, clientKey } from "@/lib/rate-limit";

export async function GET(req: Request) {
  if (!await allowDistributedRequest(clientKey(req, "oauth-callback"), 10, 10 * 60_000)) return new Response("Too many requests", { status: 429 });
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const clientId = process.env.GITHUB_APP_CLIENT_ID;
  const clientSecret = process.env.GITHUB_APP_CLIENT_SECRET;
  if (!code || !state || !clientId || !clientSecret || !process.env.DATABASE_URL) return new Response("Invalid OAuth request", { status: 400 });
  const stateHash = createHash("sha256").update(state).digest("hex");
  const stateRow = await pool.query("DELETE FROM oauth_states WHERE state_hash = $1 AND expires_at > now() RETURNING state_hash", [stateHash]);
  if (stateRow.rowCount !== 1) return new Response("Invalid or expired OAuth state", { status: 400 });
  const tokenRes = await fetch("https://github.com/login/oauth/access_token", { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: process.env.GITHUB_OAUTH_REDIRECT_URI }), signal: AbortSignal.timeout(5000) });
  const token = (await tokenRes.json()) as { access_token?: string };
  if (!tokenRes.ok || !token.access_token) return new Response("GitHub authorization failed", { status: 502 });
  const userRes = await fetch("https://api.github.com/user", { headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token.access_token}`, "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "badgesmith" }, signal: AbortSignal.timeout(5000) });
  const user = (await userRes.json()) as { id?: number; login?: string };
  if (!userRes.ok || !user.id || !user.login) return new Response("GitHub user lookup failed", { status: 502 });
  const userRow = await pool.query("INSERT INTO users (github_user_id, github_login, github_token_enc) VALUES ($1, $2, $3) ON CONFLICT (github_user_id) DO UPDATE SET github_login = EXCLUDED.github_login, github_token_enc = EXCLUDED.github_token_enc, updated_at = now() RETURNING id", [user.id, user.login, encrypt(token.access_token)]);
  const installationsRes = await fetch("https://api.github.com/user/installations?per_page=100", { headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token.access_token}`, "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "badgesmith" }, signal: AbortSignal.timeout(5000) });
  if (installationsRes.ok) {
    const installations = (await installationsRes.json()) as { installations?: { id: number; account?: { login?: string } }[] };
    for (const installation of installations.installations ?? []) {
      if (installation.id && installation.account?.login) await pool.query("INSERT INTO github_installations (user_id, installation_id, account_login) VALUES ($1, $2, $3) ON CONFLICT (installation_id) DO UPDATE SET user_id = EXCLUDED.user_id, account_login = EXCLUDED.account_login", [userRow.rows[0].id, installation.id, installation.account.login]);
    }
  }
  const session = randomBytes(32).toString("base64url");
  await pool.query("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '30 days')", [hashSessionToken(session), userRow.rows[0].id]);
  return new Response(null, { status: 303, headers: { Location: "/", "Set-Cookie": `badgesmith_session=${session}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000` } });
}
