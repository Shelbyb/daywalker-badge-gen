import { content, layout } from "../kit";
import type { BadgeSpec, StyleOut } from "../types";

const H = 26;
const CHROME = 40;
const CYCLE = ["#7ee787", "#79c0ff", "#d2a8ff", "#ffa657", "#ff7b72"];

/** Window chrome with traffic lights and mono text. */
export function terminal(spec: BadgeSpec): StyleOut & { width: number } {
  const segments = spec.segments.map((s, i) => (i === 0 && spec.segments.length > 1 ? { ...s, text: s.text + ":" } : s));
  const l = layout({ ...spec, segments }, { size: 11, padX: 4, mono: true, offset: CHROME });
  const W = l.width + CHROME + 4;
  const body =
    `<rect width="${W}" height="${H}" fill="#161b22"/>` +
    `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="6" fill="none" stroke="#30363d"/>` +
    `<circle cx="12" cy="13" r="3.5" fill="#ff5f56"/><circle cx="23" cy="13" r="3.5" fill="#ffbd2e"/><circle cx="34" cy="13" r="3.5" fill="#27c93f"/>` +
    l.cells
      .map((c) =>
        content(c, { size: 11, y: 17, mono: true, bold: c.index > 0, fill: c.index === 0 ? "#8b949e" : c.seg.color ?? CYCLE[(c.index - 1) % CYCLE.length] }),
      )
      .join("");
  return { width: W, height: H, body, clip: `<rect width="${W}" height="${H}" rx="6"/>` };
}
