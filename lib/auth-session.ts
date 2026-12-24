import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { pool } from "./auth-db";

export function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function currentUser() {
  const token = (await cookies()).get("badgesmith_session")?.value;
  if (!token) return null;
  const result = await pool.query(
    "SELECT u.id, u.github_user_id, u.github_login FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = $1 AND s.expires_at > now()",
    [hashSessionToken(token)],
  );
  return result.rows[0] ?? null;
}
