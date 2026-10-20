import { parseColor } from "./colors";

/** Built-in scale for percentages where higher is better (coverage, pass rate). */
export const GOOD_HIGH = { t: [50, 70, 80, 90], c: ["#e03131", "#e8590c", "#f59f00", "#8cb82a", "#2ea44f"] };

/**
 * Picks a colour for `value`. `t` are ascending thresholds, `c` has t.length + 1 colours:
 * value < t[0] -> c[0], t[0] <= value < t[1] -> c[1], … value >= last -> c[last].
 */
export function scaleColor(value: number, t: number[], c: string[]): string | undefined {
  if (!Number.isFinite(value) || c.length !== t.length + 1) return undefined;
  let i = 0;
  while (i < t.length && value >= t[i]) i++;
  return c[i];
}

/** Reads `ts=50,80&tc=red,orange,green` from the query. Returns undefined if invalid. */
export function scaleFromQuery(q: { get(n: string): string | null }): { t: number[]; c: string[] } | undefined {
  const ts = q.get("ts");
  const tc = q.get("tc");
  if (!ts || !tc) return undefined;
  const t = ts.split(",").map(Number);
  const c = tc.split(",").map((x) => parseColor(x));
  if (t.length > 8 || t.some((n) => !Number.isFinite(n)) || t.some((n, i) => i > 0 && n < t[i - 1])) return undefined;
  if (c.length !== t.length + 1 || c.some((x) => !x)) return undefined;
  return { t, c: c as string[] };
}
