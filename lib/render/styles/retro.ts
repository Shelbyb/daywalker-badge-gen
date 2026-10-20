import { accentOf, content, layout, round } from "../kit";
import type { BadgeSpec, StyleOut } from "../types";

const H = 22;
const SHADOW = 4;
const PASTELS = ["#ff8fab", "#8ecae6", "#b7e4c7", "#ffd6a5", "#cdb4db"];

/** Hard offset shadow, mono type, flat pastel blocks. */
export function retro(spec: BadgeSpec): StyleOut & { width: number } {
  const accent = accentOf(spec, PASTELS[0]);
  const l = layout(spec, { size: 12, padX: 10, bold: true, mono: true, labelBg: "#ffe66d", valueColors: [accent, ...PASTELS.slice(1)] });
  const body =
    `<rect x="${SHADOW}" y="${SHADOW}" width="${l.width}" height="${H}" fill="#111"/>` +
    l.cells.map((c) => `<rect x="${c.x}" width="${round(c.w)}" height="${H}" fill="${c.bg}"/>`).join("") +
    l.cells
      .slice(1)
      .map((c) => `<line x1="${c.x}" y1="0" x2="${c.x}" y2="${H}" stroke="#111" stroke-width="2"/>`)
      .join("") +
    `<rect x="1" y="1" width="${l.width - 2}" height="${H - 2}" fill="none" stroke="#111" stroke-width="2"/>` +
    l.cells.map((c) => content(c, { size: 12, y: 15, bold: true, mono: true, fill: "#111" })).join("");
  return { width: l.width + SHADOW, height: H + SHADOW, body, clip: "" };
}
