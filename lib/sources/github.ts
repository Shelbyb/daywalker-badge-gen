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
}

const METRICS = ["stars", "forks", "issues", "license", "language", "last-commit", "release"] as const;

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
  async fetch({ metric, args }) {
    const [owner, repo] = args;
    if (!owner || !repo || !/^[\w.-]+$/.test(owner) || !/^[\w.-]+$/.test(repo)) throw new SourceError("use /s/github/<metric>/<owner>/<repo>");
    const base = `https://api.github.com/repos/${owner}/${repo}`;
    if (metric === "release") {
      const r = (await cachedApi(`${base}/releases/latest`, true)) as { tag_name: string };
      return { label: "release", value: r.tag_name, color: "#0969da", icon: "github" };
    }
    const r = (await cachedApi(base, true)) as Repo;
    switch (metric) {
      case "stars":
        return { label: "stars", value: compact(r.stargazers_count), color: "#f59f00", icon: "github" };
      case "forks":
        return { label: "forks", value: compact(r.forks_count), color: "#0969da", icon: "github" };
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
