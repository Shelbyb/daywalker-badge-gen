import { cookies } from "next/headers";
import { pool } from "@/lib/auth-db";
import { hashSessionToken } from "@/lib/auth-session";

export async function POST() {
  const jar = await cookies();
  const token = jar.get("badgesmith_session")?.value;
  if (token) await pool.query("DELETE FROM sessions WHERE token_hash = $1", [hashSessionToken(token)]);
  jar.set("badgesmith_session", "", { path: "/", httpOnly: true, secure: true, sameSite: "lax", maxAge: 0 });
  return Response.json({ ok: true });
}
