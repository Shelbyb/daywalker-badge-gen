import { parseColor } from "@/lib/render/colors";
import { ANIMATIONS, STYLE_IDS, THEMES } from "@/lib/render/types";
import type { Animation, BadgeSpec, Segment, StyleId, Theme } from "@/lib/render/types";

export const LIMITS = { segments: 6, text: 40, series: 24 } as const;

/** `_` -> space, `__` -> literal underscore (same convention people know from other badge tools). */
function decodeText(raw: string): string {
  return raw
    .replace(/__/g, "\u0000")
    .replace(/_/g, " ")
    .replace(/\u0000/g, "_")
    .slice(0, LIMITS.text);
}

function encodeText(text: string): string {
  return encodeURIComponent(text.replace(/_/g, "__").replace(/ /g, "_"));
}

function list(v: string | null | undefined): string[] {
  return v ? v.split(",") : [];
}

export const isStyle = (v: string): v is StyleId => (STYLE_IDS as readonly string[]).includes(v);

type Query = { get(name: string): string | null };

/**
 * URL -> spec. Path parts are the segment texts, query params (all optional):
 *   c=<hex,hex,…>  per-segment colours (empty = default)
 *   i=<slug,slug,…> per-segment icons
 *   s=<n,n,n>      sparkline series on the last segment
 *   t=light|dark|auto, a=none|pulse|shimmer|blink, l=<link>
 */
export function parseRecipe(style: string, parts: string[], q: Query): BadgeSpec | null {
  if (!isStyle(style)) return null;
  const texts = parts
    .map((p) => (p.endsWith(".svg") ? p.slice(0, -4) : p))
    .slice(0, LIMITS.segments)
    .map(decodeText);
  if (texts.length < 1) return null;
  return applyOptions(style, texts, q);
}

/** Builds a spec from already-decoded texts plus the option query params. */
export function applyOptions(style: StyleId, texts: string[], q: Query): BadgeSpec {
  const colors = list(q.get("c"));
  const icons = list(q.get("i"));
  const series = list(q.get("s"))
    .map(Number)
    .filter((n) => Number.isFinite(n))
    .slice(0, LIMITS.series);

  const segments: Segment[] = texts.slice(0, LIMITS.segments).map((raw, idx) => {
    const seg: Segment = { text: raw.slice(0, LIMITS.text) };
    const color = parseColor(colors[idx]);
    if (color) seg.color = color;
    const icon = icons[idx]?.toLowerCase();
    if (icon && /^[a-z0-9]{1,40}$/.test(icon)) seg.icon = icon;
    if (idx === texts.length - 1 && series.length > 1) seg.series = series;
    return seg;
  });

  const t = q.get("t") ?? "auto";
  const a = q.get("a") ?? "none";
  return {
    style,
    segments,
    theme: (THEMES as readonly string[]).includes(t) ? (t as Theme) : "auto",
    animate: (ANIMATIONS as readonly string[]).includes(a) ? (a as Animation) : "none",
    link: q.get("l") ?? undefined,
  };
}

/** Option query params (c, i, s, t, a) shared by the /b and /s endpoints. */
export function optionsQuery(spec: BadgeSpec): URLSearchParams {
  const params = new URLSearchParams();
  const colors = spec.segments.map((s) => s.color?.slice(1) ?? "");
  if (colors.some(Boolean)) params.set("c", colors.join(","));
  const icons = spec.segments.map((s) => s.icon ?? "");
  if (icons.some(Boolean)) params.set("i", icons.join(","));
  const series = spec.segments.at(-1)?.series;
  if (series?.length) params.set("s", series.join(","));
  if (spec.theme !== "auto") params.set("t", spec.theme);
  if (spec.animate !== "none") params.set("a", spec.animate);
  return params;
}

/** spec -> relative URL of the SVG endpoint (inverse of parseRecipe). */
export function specToPath(spec: BadgeSpec): string {
  const path = `/b/${spec.style}/${spec.segments.map((s) => encodeText(s.text) || "-").join("/")}.svg`;
  const qs = optionsQuery(spec).toString();
  return qs ? `${path}?${qs}` : path;
}
