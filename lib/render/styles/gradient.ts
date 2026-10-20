import { accentOf, content, layout, paint, round, specId } from "../kit";
import { shade } from "../colors";
import type { BadgeSpec, StyleOut } from "../types";

const H = 26;

/** Dark label, gradient value capsule. */
export function gradient(spec: BadgeSpec): StyleOut & { width: number } {
  const id = specId(spec);
  const accent = accentOf(spec, "#6366f1");
  const l = layout(spec, { size: 12, padX: 11, bold: true, labelBg: "#1f2430", valueColors: [accent] });
  const defs = l.cells
    .slice(1)
    .map(
      (c) =>
        `<linearGradient id="${id}g${c.index}" x1="0" x2="1"><stop offset="0" stop-color="${c.bg}"/><stop offset="1" stop-color="${shade(c.bg, -0.38)}"/></linearGradient>`,
    )
    .join("");
  const bgs = l.cells
    .map((c) => `<rect x="${c.x}" width="${round(c.w)}" height="${H}" ${c.index === 0 ? paint("fill", c.bg) : `fill="url(#${id}g${c.index})"`}/>`)
    .join("");
  const body = `<defs>${defs}</defs>` + bgs + l.cells.map((c) => content(c, { size: 12, y: 17, bold: true })).join("");
  return { width: l.width, height: H, body, clip: `<rect width="${l.width}" height="${H}" rx="${H / 2}"/>` };
}
