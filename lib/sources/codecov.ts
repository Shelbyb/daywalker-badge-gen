import { cachedApi } from "./http";
import { GOOD_HIGH, scaleColor } from "@/lib/render/scale";
import { SourceError, type Source } from "./types";

/** /s/codecov/coverage/<owner>/<repo> : public GitHub repos. Colour follows the built-in coverage scale. */
export const codecov: Source = {
  id: "codecov",
  metrics: ["coverage"],
  async fetch({ metric, args }) {
    if (metric !== "coverage") throw new SourceError(`unknown metric: ${metric}`);
    const [owner, repo] = args;
    if (!owner || !repo || !/^[\w.-]+$/.test(owner) || !/^[\w.-]+$/.test(repo)) throw new SourceError("use /s/codecov/coverage/<owner>/<repo>");
    const d = (await cachedApi(`https://api.codecov.io/api/v2/github/${owner}/repos/${repo}/`)) as { totals?: { coverage: number | null } };
    const cov = d.totals?.coverage;
    if (cov == null) return { label: "coverage", value: "unknown", color: "#9ca3af", icon: "codecov" };
    const rounded = Math.round(cov * 10) / 10;
    return { label: "coverage", value: `${rounded}%`, numeric: rounded, color: scaleColor(rounded, GOOD_HIGH.t, GOOD_HIGH.c), icon: "codecov" };
  },
};
