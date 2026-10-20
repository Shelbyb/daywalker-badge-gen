import { resolveIcon } from "@/lib/icons";
import { esc } from "./escape";
import { inkFor } from "./colors";
import { textWidth } from "./metrics";
import type { BadgeSpec, Cell, Layout } from "./types";

export function hash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

/** Stable id for a spec, used to namespace SVG ids so inline badges never collide. */
export function specId(spec: BadgeSpec): string {
  return "b" + hash(JSON.stringify(spec));
}

/** First explicitly chosen colour in the badge, else `fallback`. Styles use it as the accent. */
export function accentOf(spec: BadgeSpec, fallback = "#0969da"): string {
  return spec.segments.find((s) => s.color)?.color ?? fallback;
}

export const FONT = "Verdana,'DejaVu Sans',sans-serif";
export const MONO = "Menlo,Consolas,'DejaVu Sans Mono',monospace";

/** Default colours for value cells in stacks (first value, second value, …). */
const VALUE_COLORS = ["#0969da", "#7048e8", "#12b886", "#e8590c", "#d6336c"];

export interface LayoutOpts {
  size: number;
  padX: number;
  bold?: boolean;
  mono?: boolean;
  upper?: boolean;
  spacing?: number;
  /** Background of the first (label) cell. Default: themed `var(--lbl)`. */
  labelBg?: string;
  /** Override default value colours. */
  valueColors?: string[];
  /** Left offset applied before the first cell (for shadows etc). */
  offset?: number;
}

const ICON_GAP = 5;
const SPARK_W = 44;

export function sparkWidth() {
  return SPARK_W;
}

/** Compute x/width of every cell, resolving colours and icons. */
export function layout(spec: BadgeSpec, o: LayoutOpts): Layout {
  const iconSize = Math.round(o.size * 1.15);
  const colors = o.valueColors ?? VALUE_COLORS;
  let x = o.offset ?? 0;
  const cells: Cell[] = spec.segments.map((seg, index) => {
    const text = o.upper ? seg.text.toUpperCase() : seg.text;
    const icon = seg.icon ? resolveIcon(seg.icon) : undefined;
    // Keep height fixed, let width follow the glyph's aspect ratio (within sane bounds).
    const iconW = icon ? Math.round(Math.min(iconSize * 1.7, Math.max(iconSize * 0.6, (iconSize * icon.w) / icon.h))) : 0;
    const textW = text ? textWidth(text, o.size, { bold: o.bold, mono: o.mono, spacing: o.spacing }) : 0;
    let inner = 0;
    const iconX = o.padX;
    if (icon) inner += iconW + (text || seg.series ? ICON_GAP : 0);
    const textX = o.padX + inner;
    inner += textW;
    const sparkX = o.padX + inner + (textW ? ICON_GAP + 1 : 0);
    if (seg.series?.length) inner += (textW ? ICON_GAP + 1 : 0) + SPARK_W;
    const w = o.padX * 2 + inner;
    const bg = seg.color ?? (index === 0 ? (o.labelBg ?? "var(--lbl)") : colors[(index - 1) % colors.length]);
    const cell: Cell = {
      seg,
      index,
      x,
      w,
      textW,
      textX,
      icon,
      iconW,
      iconX,
      sparkX,
      bg,
      ink: bg.startsWith("var(") ? "var(--fg)" : inkFor(bg),
      text,
    };
    x += w;
    return cell;
  });
  return { cells, width: x - (o.offset ?? 0) };
}

/** SVG paint attribute: handles both literal colours and `var(--x)` tokens. */
export function paint(prop: "fill" | "stroke" | "stop-color", value: string): string {
  return value.startsWith("var(") ? `style="${prop}:${value}"` : `${prop}="${value}"`;
}

export interface ContentOpts {
  size: number;
  /** Text baseline y. */
  y: number;
  fill?: string;
  bold?: boolean;
  mono?: boolean;
  spacing?: number;
  opacity?: number;
}

/** Draws icon + text + sparkline for one cell. */
export function content(c: Cell, o: ContentOpts): string {
  const fill = o.fill ?? c.ink;
  const parts: string[] = [];
  const iconSize = Math.round(o.size * 1.15);
  if (c.icon) {
    const { w, h, paths } = c.icon;
    const s = Math.min(iconSize / h, c.iconW / w);
    const drawnH = h * s;
    const iy = o.y - o.size * 0.5 - drawnH / 2 + o.size * 0.1;
    const ix = c.x + c.iconX + (c.iconW - w * s) / 2;
    const ifill = paint("fill", c.seg.iconColor ?? fill);
    parts.push(
      `<g transform="translate(${round(ix)} ${round(iy)}) scale(${round(s * 1000) / 1000})" ${ifill}>` +
        paths.map((p) => `<path d="${p.d}"${p.o ? ` opacity="${p.o}"` : ""}/>`).join("") +
        `</g>`,
    );
  }
  if (c.text) {
    const fam = o.mono ? MONO : FONT;
    const ls = o.spacing ? ` letter-spacing="${o.spacing}"` : "";
    const op = o.opacity !== undefined ? ` opacity="${o.opacity}"` : "";
    parts.push(
      `<text x="${c.x + c.textX}" y="${o.y}" font-family="${fam}" font-size="${o.size}"${o.bold ? ' font-weight="700"' : ""}${ls}${op} ${paint("fill", fill)}>${esc(c.text)}</text>`,
    );
  }
  if (c.seg.series?.length) parts.push(sparkline(c.seg.series, c.x + c.sparkX, o.y - o.size * 0.95, SPARK_W, o.size * 1.1, fill));
  return parts.join("");
}

export function sparkline(series: number[], x: number, y: number, w: number, h: number, stroke: string): string {
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const pts = series.map((v, i) => {
    const px = x + (series.length === 1 ? w / 2 : (i / (series.length - 1)) * w);
    const py = max === min ? y + h / 2 : y + h - ((v - min) / span) * h;
    return [round(px), round(py)] as const;
  });
  const last = pts[pts.length - 1];
  return (
    `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" ${paint("stroke", stroke)} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="${last[0]}" cy="${last[1]}" r="1.8" ${paint("fill", stroke)}/>`
  );
}

export function round(n: number): number {
  return Math.round(n * 100) / 100;
}
