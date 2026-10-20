import { accentOf, content, layout, round } from "../kit";
import { inkFor, shade } from "../colors";
import { themed } from "../themes";
import type { BadgeSpec, StyleOut } from "../types";

const H = 28;

/** Solid label, outlined value(s) in the same accent colour. */
export function outline(spec: BadgeSpec): StyleOut & { width: number } {
  const accent = accentOf(spec);
  const l = layout(spec, { size: 12, padX: 10, bold: true, labelBg: accent });
  const first = l.cells[0];
  const body =
    `<rect width="${round(first.w)}" height="${H}" fill="${accent}"/>` +
    l.cells
      .slice(2)
      .map((c) => `<line x1="${c.x}" y1="5" x2="${c.x}" y2="${H - 5}" stroke="${accent}" stroke-opacity=".45"/>`)
      .join("") +
    `<rect x="1" y="1" width="${l.width - 2}" height="${H - 2}" rx="5" fill="none" stroke="${accent}" stroke-width="2"/>` +
    l.cells
      .map((c) => content(c, { size: 12, y: 18, bold: true, fill: c.index === 0 ? inkFor(accent) : "var(--ot)" }))
      .join("");
  const css = themed(spec.theme, `--ot:${shade(accent, -0.1)}`, `--ot:${shade(accent, 0.3)}`);
  return { css, width: l.width, height: H, body, clip: `<rect width="${l.width}" height="${H}" rx="6"/>` };
}
