import { content, layout, paint, round } from "../kit";
import type { BadgeSpec, StyleOut } from "../types";

const H = 20;
const R = 3;

/** Rounded flat badge: dark label, coloured value(s). */
export function flatplus(spec: BadgeSpec): StyleOut & { width: number } {
  const l = layout(spec, { size: 11, padX: 8 });
  const clip = `<rect width="${l.width}" height="${H}" rx="${R}"/>`;
  const body =
    l.cells.map((c) => `<rect x="${c.x}" width="${round(c.w)}" height="${H}" ${paint("fill", c.bg)}/>`).join("") +
    l.cells.map((c) => content(c, { size: 11, y: 14 })).join("");
  return { width: l.width, height: H, body, clip };
}
