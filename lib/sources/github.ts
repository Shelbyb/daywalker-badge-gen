import { cachedApi } from "./http";
import { compact } from "./format";
import { SourceError, type Source } from "./types";

interface Repo {
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  license: { spdx_id: string } | null;
  language: string | null;
  pushed_at: string;
  subscribers_count?: number;
  size: number;
  watchers_count: number;
  contributors_url?: string;
  created_at: string;
}

const METRICS = ["stars", "forks", "issues", "license", "language", "last-commit", "release", "release-age", "release-downloads", "actions", "watchers", "size", "age"] as const;

function ago(iso: string): string {
  const d = Math.max(0, Date.now() - new Date(iso).getTime()) / 1000;
  if (d < 3600) return `${Math.max(1, Math.round(d / 60))}m ago`;
  if (d < 86400) return `${Math.round(d / 3600)}h ago`;
  if (d < 86400 * 60) return `${Math.round(d / 86400)}d ago`;
  if (d < 86400 * 730) return `${Math.round(d / 86400 / 30)}mo ago`;
  return `${Math.round(d / 86400 / 365)}y ago`;
}

export const github: Source = {
  id: "github",
  metrics: METRICS,
  async fetch({ metric, args, githubToken }) {
    const [owner, repo] = args;
    if (!owner || !repo || !/^[\w.-]+$/.test(owner) || !/^[\w.-]+$/.test(repo)) throw new SourceError("use /s/github/<metric>/<owner>/<repo>");
    const base = `https://api.github.com/repos/${owner}/${repo}`;
    if (metric === "actions") return actionsStatus(base, args[2], githubToken);
    if (metric === "release") {
      const r = (await cachedApi(`${base}/releases/latest`, true, githubToken)) as { tag_name: string };
      return { label: "release", value: r.tag_name, color: "#0969da", icon: "github" };
    }
    if (metric === "release-downloads") {
      const r = (await cachedApi(`${base}/releases/latest`, true)) as { tag_name: string; assets: { download_count: number }[] };
      const downloads = r.assets.reduce((sum, asset) => sum + asset.download_count, 0);
      return { label: "release downloads", value: compact(downloads), numeric: downloads, color: "#0969da", icon: "github" };
    }
    if (metric === "release-age") {
      const r = (await cachedApi(`${base}/releases/latest`, true)) as { published_at?: string; created_at: string };
      return { label: "release", value: ago(r.published_at ?? r.created_at), color: "#0969da", icon: "github" };
    }
    const r = (await cachedApi(base, true, githubToken)) as Repo;
    switch (metric) {
      case "stars":
        return { label: "stars", value: compact(r.stargazers_count), numeric: r.stargazers_count, color: "#f59f00", icon: "github" };
      case "forks":
        return { label: "forks", value: compact(r.forks_count), numeric: r.forks_count, color: "#0969da", icon: "github" };
      case "watchers":
        return { label: "watchers", value: compact(r.subscribers_count ?? r.watchers_count), numeric: r.subscribers_count ?? r.watchers_count, color: "#7048e8", icon: "github" };
      case "size":
        return { label: "repo size", value: `${compact(r.size)} MB`, numeric: r.size, color: "#868e96", icon: "github" };
      case "age":
        return { label: "repo age", value: ago(r.created_at), color: "#12b886", icon: "github" };
      case "issues":
        return { label: "issues", value: compact(r.open_issues_count), color: r.open_issues_count ? "#e8590c" : "#2ea44f" };
      case "license":
        return { label: "license", value: r.license?.spdx_id ?? "none", color: "#2f9e44" };
      case "language":
        return { label: "language", value: r.language ?? "n/a", color: "#7048e8" };
      case "last-commit":
        return { label: "last commit", value: ago(r.pushed_at), color: "#12b886" };
      default:
        throw new SourceError(`unknown metric: ${metric}`);
    }
  },
};

interface Runs {
  workflow_runs: { status: string; conclusion: string | null }[];
}

/** /s/github/actions/<owner>/<repo>[/<workflow-file.yml>] : latest run on any branch (or that workflow). */
async function actionsStatus(base: string, workflow?: string, githubToken?: string) {
  workflow = workflow?.replace(/\.svg$/i, "");
  if (workflow && !/^[\w.-]+\.ya?ml$/.test(workflow)) throw new SourceError("workflow must be a .yml file name");
  const url = workflow ? `${base}/actions/workflows/${workflow}/runs?per_page=1` : `${base}/actions/runs?per_page=1`;
  const run = ((await cachedApi(url, true, githubToken)) as Runs).workflow_runs[0];
  if (!run) return { label: "build", value: "no runs", color: "#9ca3af", icon: "githubactions" };
  if (run.status !== "completed") return { label: "build", value: "running", color: "#f59f00", icon: "githubactions" };
  const map: Record<string, [string, string]> = {
    success: ["passing", "#2ea44f"],
    failure: ["failing", "#e03131"],
    cancelled: ["cancelled", "#9ca3af"],
    timed_out: ["timed out", "#e8590c"],
    skipped: ["skipped", "#9ca3af"],
  };
  const [value, color] = map[run.conclusion ?? ""] ?? [run.conclusion ?? "unknown", "#9ca3af"];
  return { label: "build", value, color, icon: "githubactions" };
}
