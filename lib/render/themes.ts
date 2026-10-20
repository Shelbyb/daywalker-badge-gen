import type { Theme } from "./types";

const LIGHT = "--lbl:#555e6b;--fg:#ffffff;--ink:#1c2128;--mute:#6b7380;--line:#d0d5dc;--surf:#ffffff";
const DARK = "--lbl:#30363d;--fg:#e6edf3;--ink:#e6edf3;--mute:#8b949e;--line:#3d444d;--surf:#0d1117";

/** CSS embedded in every SVG. Styles read colours via `var(--lbl)` etc. */
export function themeCss(theme: Theme): string {
  if (theme === "light") return `svg{${LIGHT}}`;
  if (theme === "dark") return `svg{${DARK}}`;
  return `svg{${LIGHT}}@media (prefers-color-scheme:dark){svg{${DARK}}}`;
}

/** CSS declarations (e.g. "--x:#fff") that differ between light and dark, honouring a forced theme. */
export function themed(theme: Theme, light: string, dark: string): string {
  if (theme === "light") return `svg{${light}}`;
  if (theme === "dark") return `svg{${dark}}`;
  return `svg{${light}}@media (prefers-color-scheme:dark){svg{${dark}}}`;
}
