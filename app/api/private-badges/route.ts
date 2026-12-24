import { currentUser } from "@/lib/auth-session";
import { createBadge, listBadges, rotateBadge, revokeBadge, updateBadge } from "@/lib/private-badges";

export async function GET() { const user = await currentUser(); if (!user) return Response.json({ error: "unauthorized" }, { status: 401 }); return Response.json({ badges: await listBadges(user.id) }); }

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });
  const body = (await req.json()) as { installationId?: string; owner?: string; repo?: string; metric?: string; args?: string[]; options?: Record<string, string> };
  if (!body.installationId || !body.owner || !body.repo || !body.metric || !/^[\w.-]+$/.test(body.owner) || !/^[\w.-]+$/.test(body.repo) || !Array.isArray(body.args) || body.args.length > 4) return Response.json({ error: "invalid badge definition" }, { status: 400 });
  const badge = await createBadge(user.id, body.installationId, body.owner, body.repo, body.metric, body.args, body.options ?? {});
  return Response.json({ ...badge, url: `/private/${badge.token}.svg` }, { status: 201 });
}

export async function PATCH(req: Request) { const user = await currentUser(); if (!user) return Response.json({ error: "unauthorized" }, { status: 401 }); const body = await req.json() as { id?: string; expiresAt?: string | null; allowedRepos?: string[]; action?: string }; if (!body.id || !/^[0-9a-f-]{36}$/i.test(body.id)) return Response.json({ error: "valid id required" }, { status: 400 }); if (body.action === "revoke") await revokeBadge(user.id, body.id); else if (body.action === "rotate") { const rotated = await rotateBadge(user.id, body.id); return Response.json({ ...rotated, url: `/private/${rotated.token}.svg` }); } else { if (body.expiresAt !== null && body.expiresAt !== undefined && (!Number.isFinite(Date.parse(body.expiresAt)) || Date.parse(body.expiresAt) <= Date.now())) return Response.json({ error: "expiresAt must be a future ISO date" }, { status: 400 }); const allowedRepos = body.allowedRepos ?? []; if (!Array.isArray(allowedRepos) || allowedRepos.some((repo) => typeof repo !== "string" || !/^[\w.-]+\/[\w.-]+$/.test(repo))) return Response.json({ error: "allowedRepos must contain owner/name values" }, { status: 400 }); await updateBadge(user.id, body.id, body.expiresAt ?? null, allowedRepos.slice(0, 100)); } return Response.json({ ok: true }); }
