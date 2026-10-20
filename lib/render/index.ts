import { esc } from "./escape";
import { animation } from "./animate";
import { specId } from "./kit";
import { themeCss } from "./themes";
import { flatplus } from "./styles/flatplus";
import { gradient } from "./styles/gradient";
import { outline } from "./styles/outline";
import { pill } from "./styles/pill";
import { glossy } from "./styles/glossy";
import { neon } from "./styles/neon";
import { retro } from "./styles/retro";
import { minimal } from "./styles/minimal";
import { ribbon } from "./styles/ribbon";
import { terminal } from "./styles/terminal";
import type { BadgeSpec, Renderer, StyleId } from "./types";

export const RENDERERS: Partial<Record<StyleId, Renderer>> = {
  flatplus,
  gradient,
  outline,
  pill,
  glossy,
  neon,
  retro,
  minimal,
  ribbon,
  terminal,
};

export function describe(spec: BadgeSpec): string {
  return spec.segments
    .map((s) => s.text)
    .filter(Boolean)
    .join(": ");
}

/** Render a validated spec to a standalone SVG document. Pure and synchronous. */
export function renderBadge(spec: BadgeSpec): string {
  const r = RENDERERS[spec.style] ?? flatplus;
  const out = r(spec);
  const pad = out.pad ?? 0;
  const W = out.width + pad * 2;
  const H = out.height + pad * 2;
  const uid = specId(spec);
  const label = esc(describe(spec));
  const anim = animation(spec.animate, uid, out.width, out.height);
  const clip = out.clip ? `<clipPath id="${uid}">${out.clip}</clipPath>` : "";
  const content = anim.wrap(out.body) + anim.overlay;
  const inner = out.clip ? `<g clip-path="url(#${uid})">${content}</g>` : content;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">` +
    `<title>${label}</title><style>${themeCss(spec.theme)}${out.css ?? ""}${anim.css}</style>` +
    (clip ? `<defs>${clip}</defs>` : "") +
    `<g transform="translate(${pad} ${pad})">${inner}</g></svg>`
  );
}
