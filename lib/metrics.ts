import { createClient, type RedisClientType } from "redis";
type Metric = { label: string; value: string; color?: string; numeric?: number; series?: number[]; updatedAt: string };
let client: RedisClientType | undefined;
async function redis() { if (!process.env.REDIS_URL) throw new Error("REDIS_URL is not configured"); if (!client) { client = createClient({ url: process.env.REDIS_URL }); client.on("error", (error) => console.error(JSON.stringify({ event: "metrics.redis_error", error: String(error) }))); } if (!client.isOpen) await client.connect(); return client; }
export async function writeMetric(namespace: string, name: string, metric: Metric, ttl: number) { await (await redis()).set(`badgesmith:metric:${namespace}:${name}`, JSON.stringify(metric), { EX: ttl }); }
export async function readMetric(namespace: string, name: string): Promise<Metric | null> { const value = await (await redis()).get(`badgesmith:metric:${namespace}:${name}`); return value ? JSON.parse(value) as Metric : null; }
