import { cachedPublicJson } from "./http";
import { compact } from "./format";
import { evalPath } from "./jsonpath";
import { SourceError, type Source } from "./types";

/** /s/json/<label>?url=https://…&path=$.engines.vscode  (metric = label) */
export const json: Source = {
  id: "json",
  metrics: ["<label>"],
  async fetch({ metric, query }) {
    const url = query.get("url");
    const path = query.get("path");
    if (!url || !path) throw new SourceError("url and path are required");
    const data = await cachedPublicJson(url);
    let v: unknown;
    try {
      v = evalPath(data, path);
    } catch {
      throw new SourceError("bad path");
    }
    if (v === undefined) throw new SourceError("path not found");
    const label = metric.replace(/_/g, " ");
    if (Array.isArray(v) && v.length > 1 && v.every((x) => typeof x === "number")) {
      const nums = v as number[];
      return { label, value: compact(nums[nums.length - 1]), series: nums.slice(-24), color: "#0969da" };
    }
    if (typeof v === "number") return { label, value: compact(v), color: "#0969da" };
    if (typeof v === "string" || typeof v === "boolean") return { label, value: String(v), color: "#0969da" };
    throw new SourceError("value is not a scalar");
  },
};
