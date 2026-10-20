import { accentOf, content, layout, paint, round, specId } from "../kit";
import type { BadgeSpec, StyleOut } from "../types";

const H = 28;

/** Web-2.0 gloss: darkened label, bright top highlight. */
export function glossy(spec: BadgeSpec): StyleOut & { width: number } {
  const id = specId(spec);
  const accent = accentOf(spec, "#1c7ed6");
  const l = layout(spec, { size: 12, padX: 11, bold: true, labelBg: accent, valueColors: [accent] });
  const first = l.cells[0];
  const body =
    `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
    l.cells.map((c) => `<rect x="${c.x}" width="${round(c.w)}" height="${H}" ${paint("fill", c.bg)}/>`).join("") +
    `<rect width="${round(first.w)}" height="${H}" fill="#000" fill-opacity=".28"/>` +
    `<rect width="${l.width}" height="${H / 2}" fill="url(#${id}h)"/>` +
    `<rect x=".5" y=".5" width="${l.width - 1}" height="${H - 1}" rx="7.5" fill="none" stroke="#000" stroke-opacity=".2"/>` +
    l.cells.map((c) => content(c, { size: 12, y: 18, bold: true, fill: "#ffffff" })).join("");
  return { width: l.width, height: H, body, clip: `<rect width="${l.width}" height="${H}" rx="8"/>` };
}
