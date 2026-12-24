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

export async function PATCH(req: Request) { const user = await currentUser(); if (!user) return Response.json({ error: "unauthorized" }, { status: 401 }); const body = await req.json() as { id?: string; expiresAt?: string | null; allowedRepos?: string[]; action?: string }; if (!body.id) return Response.json({ error: "id required" }, { status: 400 }); if (body.action === "revoke") await revokeBadge(user.id, body.id); else if (body.action === "rotate") return Response.json(await rotateBadge(user.id, body.id)); else await updateBadge(user.id, body.id, body.expiresAt ?? null, body.allowedRepos ?? []); return Response.json({ ok: true }); }
