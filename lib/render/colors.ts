const NAMED: Record<string, string> = {
  brightgreen: "#2ea44f",
  green: "#2f9e44",
  success: "#2ea44f",
  yellowgreen: "#8cb82a",
  yellow: "#f59f00",
  orange: "#e8590c",
  important: "#e8590c",
  red: "#e03131",
  critical: "#e03131",
  blue: "#0969da",
  informational: "#0969da",
  lightgrey: "#9ca3af",
  grey: "#6b7280",
  gray: "#6b7280",
  inactive: "#9ca3af",
  purple: "#7048e8",
  pink: "#d6336c",
  teal: "#12b886",
  cyan: "#15aabf",
  indigo: "#4c6ef5",
  black: "#111111",
  white: "#ffffff",
};

/** Accepts "2ea44f", "#2ea44f", "#abc" or a named colour. Returns a normalised "#rrggbb" or undefined. */
export function parseColor(input: string | null | undefined): string | undefined {
  if (!input) return undefined;
  const v = input.trim().toLowerCase();
  if (NAMED[v]) return NAMED[v];
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/.exec(v);
  if (!m) return undefined;
  const h = m[1];
  return "#" + (h.length === 3 ? [...h].map((c) => c + c).join("") : h);
}

export function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Black or white, whichever reads better on `bg`. CSS-var backgrounds fall back to white. */
export function inkFor(bg: string): string {
  if (!bg.startsWith("#")) return "#ffffff";
  return luminance(bg) > 0.42 ? "#14181f" : "#ffffff";
}

/** Mix `hex` with black (amount<0) or white (amount>0). amount in [-1, 1]. */
export function shade(hex: string, amount: number): string {
  const target = amount < 0 ? 0 : 255;
  const a = Math.abs(amount);
  const out = rgb(hex).map((v) => Math.round(v + (target - v) * a));
  return "#" + out.map((v) => v.toString(16).padStart(2, "0")).join("");
}
