import { currentUser } from "@/lib/auth-session";
import { createBadge } from "@/lib/private-badges";

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });
  const body = (await req.json()) as { installationId?: string; owner?: string; repo?: string; metric?: string; args?: string[]; options?: Record<string, string> };
  if (!body.installationId || !body.owner || !body.repo || !body.metric || !/^[\w.-]+$/.test(body.owner) || !/^[\w.-]+$/.test(body.repo) || !Array.isArray(body.args) || body.args.length > 4) return Response.json({ error: "invalid badge definition" }, { status: 400 });
  const badge = await createBadge(user.id, body.installationId, body.owner, body.repo, body.metric, body.args, body.options ?? {});
  return Response.json({ ...badge, url: `/private/${badge.token}.svg` }, { status: 201 });
}
