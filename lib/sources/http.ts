import { cacheLife, cacheTag } from "next/cache";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { SourceError } from "./types";
import { githubAuthHeader } from "../github-app";

const MAX_BYTES = 1_000_000;

async function readJson(res: Response): Promise<unknown> {
  const text = await res.text();
  if (text.length > MAX_BYTES) throw new SourceError("response too large");
  try {
    return JSON.parse(text);
  } catch {
    throw new SourceError("not json");
  }
}

/** Server-only authenticated JSON POST. Never cache requests or include credentials in URLs. */
export async function authenticatedApiPost(url: string, body: unknown, token: string, accept = "application/json"): Promise<unknown> {
  const target = new URL(url);
  if (target.protocol !== "https:" || target.username || target.password) throw new SourceError("upstream url not allowed");
  const res = await fetch(target, {
    method: "POST",
    redirect: "error",
    headers: {
      Accept: accept,
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "badgesmith",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new SourceError(`upstream ${res.status}`);
  return readJson(res);
}

export async function authenticatedApiGet(url: string, token: string, accept = "application/json"): Promise<unknown> {
  const target = new URL(url);
  if (target.protocol !== "https:" || target.username || target.password) throw new SourceError("upstream url not allowed");
  const res = await fetch(target, { redirect: "error", headers: { Accept: accept, Authorization: `Bearer ${token}`, "User-Agent": "badgesmith" }, signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new SourceError(`upstream ${res.status}`);
  return readJson(res);
}

export async function authenticatedFormPost(url: string, fields: Record<string, string>, token: string): Promise<unknown> {
  const target = new URL(url);
  if (target.protocol !== "https:" || target.username || target.password) throw new SourceError("upstream url not allowed");
  const res = await fetch(target, { method: "POST", redirect: "error", headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "badgesmith" }, body: new URLSearchParams({ api_key: token, ...fields }), signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new SourceError(`upstream ${res.status}`);
  return readJson(res);
}

/** Cached GET of a trusted JSON API (GitHub, npm). Revalidates hourly. */
export async function cachedApi(url: string, github = false, githubToken?: string): Promise<unknown> {
  "use cache";
  cacheLife("hours");
  if (github) {
    const repo = url.match(/^https:\/\/api\.github\.com\/repos\/([^/]+\/[^/?]+)/)?.[1];
    if (repo) cacheTag(`github:${repo.toLowerCase()}`);
  }
  const headers: Record<string, string> = { Accept: "application/json", "User-Agent": "badgesmith" };
  if (github) {
    const auth = githubToken ? `Bearer ${githubToken}` : await githubAuthHeader();
    if (auth) headers.Authorization = auth;
  }
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(5000) });
  if (res.status === 404) throw new SourceError("not found");
  if (!res.ok) throw new SourceError(`upstream ${res.status}`);
  return readJson(res);
}

/** Hosts we refuse to fetch for user-supplied URLs (basic SSRF guard). */
export function assertPublicUrl(raw: string): URL {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    throw new SourceError("bad url");
  }
  const h = u.hostname.toLowerCase();
  const blockedSuffix = [".local", ".internal", ".localhost", ".lan", ".home", ".corp"];
  if (
    u.protocol !== "https:" ||
    (u.port && u.port !== "443") ||
    u.username ||
    u.password ||
    !h.includes(".") ||
    /^[\d.]+$/.test(h) ||
    h.includes(":") ||
    h.startsWith("[") ||
    h === "localhost" ||
    blockedSuffix.some((s) => h.endsWith(s))
  ) {
    throw new SourceError("url not allowed");
  }
  return u;
}

function isPrivateAddress(address: string): boolean {
  if (isIP(address) === 4) {
    const [a, b] = address.split(".").map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  }
  const normalized = address.toLowerCase();
  return normalized === "::1" || normalized === "::" || normalized.startsWith("fc") || normalized.startsWith("fd") || normalized.startsWith("fe8") || normalized.startsWith("fe9") || normalized.startsWith("fea") || normalized.startsWith("feb");
}

/** Cached fetch of a user-supplied public JSON URL. No redirects, 1 MB cap, 5 s timeout. */
export async function cachedPublicJson(raw: string): Promise<unknown> {
  "use cache";
  cacheLife("minutes");
  const u = assertPublicUrl(raw);
  try {
    const addresses = await lookup(u.hostname, { all: true, verbatim: true });
    if (!addresses.length || addresses.some(({ address }) => isPrivateAddress(address))) throw new Error("private address");
  } catch {
    throw new SourceError("url not allowed");
  }
  const res = await fetch(u, { redirect: "error", headers: { Accept: "application/json", "User-Agent": "badgesmith" }, signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new SourceError(`upstream ${res.status}`);
  return readJson(res);
}
