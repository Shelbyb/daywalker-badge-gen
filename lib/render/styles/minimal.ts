import { accentOf, content, layout } from "../kit";
import type { BadgeSpec, StyleOut } from "../types";

const H = 22;

/** No background: a status dot, muted label, bold value. Follows the theme. */
export function minimal(spec: BadgeSpec): StyleOut & { width: number } {
  const accent = accentOf(spec, "#2ea44f");
  const dot = 14;
  const l = layout(spec, { size: 12, padX: 4, offset: dot });
  const body =
    `<circle cx="6" cy="11" r="4" fill="${accent}"/>` +
    l.cells
      .map((c) =>
        content(c, {
          size: 12,
          y: 15,
          bold: c.index > 0,
          fill: c.seg.color && c.index > 0 ? c.seg.color : c.index === 0 ? "var(--mute)" : "var(--ink)",
        }),
      )
      .join("");
  return { width: l.width + dot + 2, height: H, body, clip: "" };
}
