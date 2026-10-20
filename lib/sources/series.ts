import { compact } from "./format";
import { SourceError, type Source } from "./types";

/** /s/series/<label>?v=1,3,2,5 : shows the last value with a sparkline. No network. */
export const series: Source = {
  id: "series",
  metrics: ["<label>"],
  async fetch({ metric, query }) {
    const nums = (query.get("v") ?? "")
      .split(",")
      .map(Number)
      .filter((n) => Number.isFinite(n))
      .slice(0, 24);
    if (nums.length < 2) throw new SourceError("v needs at least two numbers");
    return { label: metric.replace(/_/g, " "), value: compact(nums[nums.length - 1]), series: nums, color: "#12b886" };
  },
};
