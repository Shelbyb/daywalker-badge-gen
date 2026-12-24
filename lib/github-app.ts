import { createSign } from "node:crypto";
import { SourceError } from "./sources/types";

const TOKEN_TTL_MS = 50 * 60 * 1000;
let cached: { token: string; expiresAt: number; installationId: string } | undefined;

function appJwt(): string {
  const appId = process.env.GITHUB_APP_ID;
  const rawKey = process.env.GITHUB_APP_PRIVATE_KEY;
  if (!appId || !rawKey) throw new SourceError("GitHub App is not configured");
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(JSON.stringify({ iat: now - 60, exp: now + 9 * 60, iss: appId })).toString("base64url");
  const unsigned = `${header}.${payload}`;
  const key = rawKey.replace(/\\n/g, "\n");
  const signature = createSign("RSA-SHA256").update(unsigned).sign(key, "base64url");
  return `${unsigned}.${signature}`;
}

/** Returns an installation token for the configured GitHub App. Tokens never leave the server. */
export async function githubAppToken(overrideInstallationId?: string): Promise<string | undefined> {
  const installationId = overrideInstallationId ?? process.env.GITHUB_APP_INSTALLATION_ID;
  if (!process.env.GITHUB_APP_ID || !process.env.GITHUB_APP_PRIVATE_KEY || !installationId) return undefined;
  if (cached && cached.installationId === installationId && cached.expiresAt > Date.now()) return cached.token;

  const res = await fetch(`https://api.github.com/app/installations/${encodeURIComponent(installationId)}/access_tokens`, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${appJwt()}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "badgesmith",
    },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new SourceError(`GitHub App token ${res.status}`);
  const body = (await res.json()) as { token?: string; expires_at?: string };
  if (!body.token) throw new SourceError("GitHub App token missing");
  cached = { token: body.token, installationId, expiresAt: Math.min(Date.now() + TOKEN_TTL_MS, body.expires_at ? Date.parse(body.expires_at) - 60_000 : Infinity) };
  return body.token;
}

export async function githubAuthHeader(): Promise<string | undefined> {
  return (await githubAppToken()) ?? (process.env.GITHUB_TOKEN ? `Bearer ${process.env.GITHUB_TOKEN}` : undefined);
}
