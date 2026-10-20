import { accentOf, content, layout, paint, round } from "../kit";
import type { BadgeSpec, StyleOut } from "../types";

const H = 24;
const ARROW = 8;

/** Arrow-shaped, uppercase. Great for steps and roadmaps. */
export function ribbon(spec: BadgeSpec): StyleOut & { width: number } {
  const accent = accentOf(spec, "#1971c2");
  const l = layout(spec, { size: 11, padX: 10, bold: true, upper: true, spacing: 0.5, labelBg: accent, valueColors: [accent] });
  const W = l.width + ARROW;
  const last = l.cells.length - 1;
  const body =
    l.cells
      .map((c) => `<rect x="${c.x}" width="${round(c.w + (c.index === last ? ARROW : 0))}" height="${H}" ${paint("fill", c.bg)}/>`)
      .join("") +
    `<rect width="${round(l.cells[0].w)}" height="${H}" fill="#000" fill-opacity=".25"/>` +
    l.cells
      .slice(1)
      .map((c) => `<path d="M${c.x - 3} 0L${c.x + 3} ${H / 2}L${c.x - 3} ${H}" fill="none" stroke="#fff" stroke-opacity=".4"/>`)
      .join("") +
    l.cells.map((c) => content(c, { size: 11, y: 16, bold: true, spacing: 0.5, fill: "#ffffff" })).join("");
  return { width: W, height: H, body, clip: `<path d="M0 0H${W - ARROW}L${W} ${H / 2}L${W - ARROW} ${H}H0Z"/>` };
}
