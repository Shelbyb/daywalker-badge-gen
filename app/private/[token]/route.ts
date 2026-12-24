import { applyOptions, isStyle } from "@/lib/recipe";
import { renderBadge } from "@/lib/render";
import { CACHE, svgResponse } from "@/lib/svg-response";
import { githubAppToken } from "@/lib/github-app";
import { pool } from "@/lib/auth-db";
import { SOURCES, SourceError, type SourceResult } from "@/lib/sources";

export async function GET(req: Request, ctx: { params: Promise<Record<string, string>> }) {
  const rawToken = (await ctx.params as { token: string }).token;
  const token = rawToken.endsWith(".svg") ? rawToken.slice(0, -4) : rawToken;
  const row = (await pool.query("SELECT b.*, i.installation_id::text AS github_installation_id FROM private_badges b JOIN github_installations i ON i.id = b.installation_id WHERE b.token_hash = encode(digest($1, 'sha256'), 'hex') AND b.revoked_at IS NULL AND (b.expires_at IS NULL OR b.expires_at > now())", [token])).rows[0] as { id: string; owner: string; repo: string; metric: string; args: string[]; options: Record<string, string>; allowed_repos: string[]; github_installation_id: string } | undefined;
  if (!row) return new Response("Badge not found", { status: 404 });
  if (row.allowed_repos?.length && !row.allowed_repos.includes(`${row.owner}/${row.repo}`)) return new Response("Badge not permitted for this repository", { status: 403 });
  void pool.query("UPDATE private_badges SET access_count = access_count + 1, last_accessed_at = now() WHERE id = $1", [row.id]).catch(() => {});
  void pool.query("INSERT INTO badge_access_log (badge_id) VALUES ($1)", [row.id]).catch(() => {});
  const source = SOURCES.github;
  const q = new URLSearchParams(row.options);
  const style = q.get("style") ?? "flatplus";
  if (!isStyle(style)) return new Response("Unknown style", { status: 400 });
  const githubToken = await githubAppToken(row.github_installation_id);
  if (!githubToken) return new Response("GitHub App is not configured", { status: 503 });
  let result: SourceResult;
  try {
    result = await source.fetch({ metric: row.metric, args: [row.owner, row.repo, ...row.args], query: q, githubToken });
  } catch (error) {
    const message = error instanceof SourceError ? error.message : "unavailable";
    result = { label: row.metric.replace(/_/g, " "), value: message.slice(0, 28), color: "#9ca3af" };
  }
  const spec = applyOptions(style, [result.label, result.value], q, result.numeric);
  const [label, value] = spec.segments;
  if (!label.icon && result.icon) label.icon = result.icon;
  if (!value.color && result.color) value.color = result.color;
  if (result.series && !value.series) value.series = result.series;
  return svgResponse(req, renderBadge(spec), CACHE.live);
}
