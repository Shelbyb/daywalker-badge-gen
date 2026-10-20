import { accentOf, content, layout, round } from "../kit";
import { inkFor } from "../colors";
import type { BadgeSpec, StyleOut } from "../types";

const H = 28;

/** Tinted pill with a solid label chip. */
export function pill(spec: BadgeSpec): StyleOut & { width: number } {
  const accent = accentOf(spec, "#7048e8");
  const l = layout(spec, { size: 12, padX: 12, bold: true, labelBg: accent, valueColors: [accent] });
  const first = l.cells[0];
  const body =
    l.cells
      .slice(1)
      .map((c) => `<rect x="${c.x}" width="${round(c.w)}" height="${H}" fill="${c.bg}" fill-opacity=".14"/>`)
      .join("") +
    `<rect width="${round(first.w)}" height="${H}" rx="${H / 2}" fill="${first.bg}"/>` +
    l.cells.map((c) => content(c, { size: 12, y: 18, bold: true, fill: c.index === 0 ? inkFor(first.bg) : c.bg })).join("");
  return { width: l.width, height: H, body, clip: `<rect width="${l.width}" height="${H}" rx="${H / 2}"/>` };
}
