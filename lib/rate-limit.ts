type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
import { createClient, type RedisClientType } from "redis";

let redisClient: RedisClientType | undefined;

async function distributedAllow(key: string, limit: number, windowMs: number): Promise<boolean> {
  const url = process.env.REDIS_URL;
  if (!url) return true;
  try {
    redisClient ??= createClient({ url });
    if (!redisClient.isOpen) await redisClient.connect();
    const bucket = `badgesmith:ratelimit:${key}`;
    const count = await redisClient.incr(bucket);
    if (count === 1) await redisClient.pExpire(bucket, windowMs);
    return count <= limit;
  } catch {
    return true;
  }
}

/** Best-effort per-instance guard; use an edge rate limit for distributed enforcement. */
export function allowRequest(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 10_000) for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}

export function clientKey(req: Request, scope: string): string {
  // Forwarded headers are client-controlled unless the deployment explicitly
  // declares a trusted reverse proxy in front of the app.
  const trusted = process.env.TRUSTED_PROXY_HEADERS === "true";
  const forwarded = trusted ? req.headers.get("x-forwarded-for")?.split(",", 1)[0]?.trim() : undefined;
  const cloudflare = trusted ? req.headers.get("cf-connecting-ip")?.trim() : undefined;
  return `${scope}:${cloudflare || forwarded || "unknown"}`;
}

export async function allowDistributedRequest(key: string, limit: number, windowMs: number): Promise<boolean> {
  if (!allowRequest(key, limit, windowMs)) return false;
  return distributedAllow(key, limit, windowMs);
}
