/**
 * Tiny JSONPath-ish evaluator: `$.a.b[0].c`, `a.b`, `$["key with space"]`, `$.list[-1]`.
 * No filters or wildcards on purpose.
 */
export function evalPath(data: unknown, path: string): unknown {
  const tokens: (string | number)[] = [];
  const re = /\.?([A-Za-z_$][\w$-]*)|\[(-?\d+)\]|\["([^"]*)"\]|\['([^']*)'\]/gy;
  let p = path.trim();
  if (p.startsWith("$")) p = p.slice(1);
  let m: RegExpExecArray | null;
  let last = 0;
  re.lastIndex = 0;
  while ((m = re.exec(p))) {
    last = re.lastIndex;
    if (m[1] !== undefined) tokens.push(m[1]);
    else if (m[2] !== undefined) tokens.push(Number(m[2]));
    else tokens.push(m[3] ?? m[4]);
  }
  if (last !== p.length) throw new Error("bad path");
  let cur: unknown = data;
  for (const t of tokens) {
    if (cur === null || typeof cur !== "object") return undefined;
    if (typeof t === "number") {
      if (!Array.isArray(cur)) return undefined;
      cur = cur[t < 0 ? cur.length + t : t];
    } else {
      if (!Object.prototype.hasOwnProperty.call(cur, t)) return undefined;
      cur = (cur as Record<string, unknown>)[t];
    }
  }
  return cur;
}
