import { cachedApi } from "./http";
import { compact } from "./format";
import { SourceError, type Source } from "./types";

interface Pkg {
  info: { version: string; license?: string; license_expression?: string; requires_python?: string };
}

/** /s/pypi/version|license|python|downloads/<package> */
export const pypi: Source = {
  id: "pypi",
  metrics: ["version", "license", "python", "downloads"],
  async fetch({ metric, args }) {
    const name = args[0] ?? "";
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name)) throw new SourceError("bad package name");
    if (metric === "downloads") {
      const d = (await cachedApi(`https://pypistats.org/api/packages/${name.toLowerCase()}/recent`)) as { data: { last_week: number } };
      return { label: "downloads", value: compact(d.data.last_week) + "/wk", numeric: d.data.last_week, color: "#3776ab", icon: "pypi" };
    }
    const { info } = (await cachedApi(`https://pypi.org/pypi/${name}/json`)) as Pkg;
    switch (metric) {
      case "version":
        return { label: "pypi", value: `v${info.version}`, color: "#3776ab", icon: "pypi" };
      case "license": {
        // `license` can hold a whole licence text on some packages; only show short values.
        const lic = info.license_expression || (info.license && info.license.length <= 24 ? info.license : "");
        return { label: "license", value: lic || "see PyPI", color: "#2f9e44" };
      }
      case "python":
        return { label: "python", value: info.requires_python || "any", color: "#3776ab", icon: "python" };
      default:
        throw new SourceError(`unknown metric: ${metric}`);
    }
  },
};
