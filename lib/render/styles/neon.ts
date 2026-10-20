import { accentOf, content, layout, round, specId } from "../kit";
import type { BadgeSpec, StyleOut } from "../types";

const H = 24;
const PAD = 6;
const CYCLE = ["#00e5ff", "#39ff14", "#ff2e93", "#ffe600", "#b388ff"];

/** Dark glass with a glowing border and glowing values. */
export function neon(spec: BadgeSpec): StyleOut & { width: number } {
  const id = specId(spec);
  const accent = accentOf(spec, CYCLE[0]);
  const l = layout(spec, { size: 12, padX: 11, bold: true, labelBg: "#0b0d12", valueColors: [accent, ...CYCLE.slice(1)] });
  const body =
    `<defs><filter id="${id}f" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` +
    `<rect width="${l.width}" height="${H}" rx="5" fill="#0b0d12"/>` +
    l.cells
      .slice(1)
      .map((c) => `<line x1="${c.x}" y1="5" x2="${c.x}" y2="${H - 5}" stroke="${accent}" stroke-opacity=".5"/>`)
      .join("") +
    `<rect x=".75" y=".75" width="${round(l.width - 1.5)}" height="${H - 1.5}" rx="4.5" fill="none" stroke="${accent}" stroke-width="1.5" filter="url(#${id}f)"/>` +
    l.cells
      .map((c) =>
        c.index === 0
          ? content(c, { size: 12, y: 16, bold: true, fill: "#9aa3b2" })
          : `<g filter="url(#${id}f)">${content(c, { size: 12, y: 16, bold: true, fill: c.bg })}</g>`,
      )
      .join("");
  return { width: l.width, height: H, body, clip: "", pad: PAD };
}
