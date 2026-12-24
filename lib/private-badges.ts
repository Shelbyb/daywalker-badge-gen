import { createHash, randomBytes } from "node:crypto";
import { pool } from "./auth-db";

export function hashBadgeToken(token: string) { return createHash("sha256").update(token).digest("hex"); }

export async function createBadge(userId: string, installationId: string, owner: string, repo: string, metric: string, args: string[], options: Record<string, string>) {
  const token = randomBytes(32).toString("base64url");
  const result = await pool.query("INSERT INTO private_badges (token_hash, user_id, installation_id, owner, repo, metric, args, options) SELECT $1, $2, id, $3, $4, $5, $6::jsonb, $7::jsonb FROM github_installations WHERE id = $8 AND user_id = $2 RETURNING id", [hashBadgeToken(token), userId, owner, repo, metric, JSON.stringify(args), JSON.stringify(options), installationId]);
  if (result.rowCount !== 1) throw new Error("Installation not found");
  return { id: result.rows[0].id as string, token };
}

export async function revokeBadge(userId: string, id: string) {
  await pool.query("UPDATE private_badges SET revoked_at = now() WHERE id = $1 AND user_id = $2", [id, userId]);
}
