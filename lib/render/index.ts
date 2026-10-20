import { esc } from "./escape";
import { themeCss } from "./themes";
import { flatplus } from "./styles/flatplus";
import type { BadgeSpec, Renderer, StyleId } from "./types";

export const RENDERERS: Partial<Record<StyleId, Renderer>> = {
  flatplus,
};

function hash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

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
  const uid = "b" + hash(JSON.stringify(spec));
  const label = esc(describe(spec));
  const clip = out.clip ? `<clipPath id="${uid}">${out.clip}</clipPath>` : "";
  const inner = out.clip ? `<g clip-path="url(#${uid})">${out.body}</g>` : out.body;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">` +
    `<title>${label}</title><style>${themeCss(spec.theme)}</style>` +
    (clip ? `<defs>${clip}</defs>` : "") +
    `<g transform="translate(${pad} ${pad})">${inner}</g></svg>`
  );
}
