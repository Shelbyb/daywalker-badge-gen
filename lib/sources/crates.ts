import { cachedApi } from "./http";
import { compact } from "./format";
import { SourceError, type Source } from "./types";

interface Crate {
  crate: { max_stable_version: string | null; max_version: string; downloads: number; recent_downloads: number | null };
  versions: { license: string | null }[];
}

/** /s/crates/version|downloads|recent|license/<crate> */
export const crates: Source = {
  id: "crates",
  metrics: ["version", "downloads", "recent", "license"],
  async fetch({ metric, args }) {
    const name = args[0] ?? "";
    if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(name)) throw new SourceError("bad crate name");
    const d = (await cachedApi(`https://crates.io/api/v1/crates/${name}`)) as Crate;
    const c = d.crate;
    switch (metric) {
      case "version":
        return { label: "crates.io", value: `v${c.max_stable_version ?? c.max_version}`, color: "#e8590c", icon: "rust" };
      case "downloads":
        return { label: "downloads", value: compact(c.downloads), numeric: c.downloads, color: "#e8590c", icon: "rust" };
      case "recent":
        return { label: "recent downloads", value: compact(c.recent_downloads ?? 0), numeric: c.recent_downloads ?? 0, color: "#e8590c" };
      case "license":
        return { label: "license", value: d.versions[0]?.license ?? "none", color: "#2f9e44" };
      default:
        throw new SourceError(`unknown metric: ${metric}`);
    }
  },
};
