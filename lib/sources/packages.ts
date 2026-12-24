import { cachedApi } from "./http";
import { compact } from "./format";
import { SourceError, type Source } from "./types";

export const rubygems: Source = {
  id: "rubygems", metrics: ["version", "downloads"], async fetch({ metric, args }) {
    const name = args[0]; if (!name || !/^[\w.-]+$/.test(name)) throw new SourceError("use /s/rubygems/<metric>/<gem>");
    const data = (await cachedApi(`https://rubygems.org/api/v1/gems/${encodeURIComponent(name)}.json`)) as { version: string; downloads: number };
    if (metric === "version") return { label: "version", value: data.version, color: "#cc342d", icon: "rubygems" };
    if (metric === "downloads") return { label: "downloads", value: compact(data.downloads), numeric: data.downloads, color: "#cc342d", icon: "rubygems" };
    throw new SourceError(`unknown metric: ${metric}`);
  },
};

export const nuget: Source = {
  id: "nuget", metrics: ["version", "downloads"], async fetch({ metric, args }) {
    const name = args[0]; if (!name || !/^[\w.-]+$/.test(name)) throw new SourceError("use /s/nuget/<metric>/<package>");
    const data = (await cachedApi(`https://api.nuget.org/v3-registration5-gz-semver2/${encodeURIComponent(name.toLowerCase())}/index.json`)) as { items?: { items?: { catalogEntry?: { version?: string }; packageContent?: string }[] }[] };
    const versions = data.items?.flatMap((page) => page.items ?? []) ?? [];
    const version = versions.at(-1)?.catalogEntry?.version ?? "unknown";
    if (metric === "version") return { label: "version", value: version, color: "#004880", icon: "nuget" };
    if (metric === "downloads") throw new SourceError("NuGet downloads unavailable from the public registration API");
    throw new SourceError(`unknown metric: ${metric}`);
  },
};
