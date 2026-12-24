export const STYLE_IDS = [
  "flatplus",
  "gradient",
  "outline",
  "pill",
  "glossy",
  "neon",
  "retro",
  "minimal",
  "ribbon",
  "terminal",
] as const;
export type StyleId = (typeof STYLE_IDS)[number];

export const THEMES = ["light", "dark", "auto"] as const;
export type Theme = (typeof THEMES)[number];

export const ANIMATIONS = ["none", "pulse", "shimmer", "blink"] as const;
export type Animation = (typeof ANIMATIONS)[number];

export interface Segment {
  text: string;
  /** Validated CSS hex colour, e.g. "#2ea44f". */
  color?: string;
  /** Font Awesome slug, e.g. "fa-solid-rocket" (or "rocket"); legacy simple-icons slugs like "github" still work. */
  icon?: string;
  /** Overrides the icon colour (defaults to the text colour). */
  iconColor?: string;
  /** Renders an inline sparkline after the text. */
  series?: number[];
}

export interface BadgeSpec {
  style: StyleId;
  /** 2 = label/value, 3+ = stacked multi-value. */
  segments: Segment[];
  theme: Theme;
  animate: Animation;
  /** Used only when generating snippets. */
  link?: string;
}

export interface Cell {
  seg: Segment;
  index: number;
  x: number;
  w: number;
  textW: number;
  /** Text offset from cell.x. */
  textX: number;
  icon?: { w: number; h: number; paths: { d: string; o?: number }[] };
  /** Drawn icon size in px. */
  iconW: number;
  iconX: number;
  sparkX: number;
  /** Background colour of this cell: hex or a `var(--…)` token. */
  bg: string;
  /** Readable text colour on `bg`. */
  ink: string;
  text: string;
}

export interface Layout {
  cells: Cell[];
  width: number;
}

export interface StyleOut {
  height: number;
  body: string;
  /** Shape markup (rect/path) used as clip for shimmer and rounded edges. */
  clip: string;
  /** Extra width reserved around the shape (shadows, glows). Default 0. */
  pad?: number;
  /** Extra CSS appended to the SVG <style> (e.g. dark-mode tweaks). */
  css?: string;
}

export type Renderer = (spec: BadgeSpec) => StyleOut & { width: number };
