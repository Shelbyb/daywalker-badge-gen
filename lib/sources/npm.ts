import { cachedApi } from "./http";
import { compact } from "./format";
import { SourceError, type Source } from "./types";

const METRICS = ["version", "downloads", "license", "types"] as const;

export const npm: Source = {
  id: "npm",
  metrics: METRICS,
  async fetch({ metric, args }) {
    const name = args.join("/");
    if (!/^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/.test(name)) throw new SourceError("bad package name");
    if (metric === "downloads") {
      const d = (await cachedApi(`https://api.npmjs.org/downloads/point/last-week/${name}`)) as { downloads: number };
      const range = (await cachedApi(`https://api.npmjs.org/downloads/range/last-month/${name}`)) as { downloads: { downloads: number }[] };
      return { label: "downloads", value: compact(d.downloads) + "/wk", color: "#cb3837", icon: "npm", series: range.downloads.map((x) => x.downloads).slice(-24) };
    }
    const p = (await cachedApi(`https://registry.npmjs.org/${name.replace("/", "%2F")}/latest`)) as { version: string; license?: string; types?: string; typings?: string };
    switch (metric) {
      case "version":
        return { label: "npm", value: `v${p.version}`, color: "#cb3837", icon: "npm" };
      case "license":
        return { label: "license", value: p.license ?? "none", color: "#2f9e44" };
      case "types":
        return { label: "types", value: p.types || p.typings ? "included" : "none", color: p.types || p.typings ? "#1971c2" : "#9ca3af" };
      default:
        throw new SourceError(`unknown metric: ${metric}`);
    }
  },
};
