import { createClient, type RedisClientType } from "redis";
let client: RedisClientType | undefined;
async function redis() { if (!process.env.REDIS_URL) return null; if (!client) client = createClient({ url: process.env.REDIS_URL }); if (!client.isOpen) await client.connect(); return client; }
/** Privacy-safe aggregate analytics: no IP, user agent, referrer, or individual reader identifiers. */
export async function recordBadgeView(key: string, ok: boolean) { const r = await redis(); if (!r) return; const day = new Date().toISOString().slice(0, 10); await r.multi().incr(`badgesmith:analytics:${day}:${key}:views`).incr(`badgesmith:analytics:${day}:${key}:${ok ? "ok" : "error"}`).expire(`badgesmith:analytics:${day}:${key}:views`, 60 * 60 * 24 * 400).exec(); }
