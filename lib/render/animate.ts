import type { Animation } from "./types";

interface Animated {
  css: string;
  /** Wraps the style body (pulse, blink). */
  wrap: (body: string) => string;
  /** Extra markup drawn on top, inside the clip (shimmer). */
  overlay: string;
}

const NONE: Animated = { css: "", wrap: (b) => b, overlay: "" };

/**
 * CSS animations (not SMIL) so `prefers-reduced-motion` is honoured even inside <img>.
 * `id` namespaces keyframes/classes so several inline badges never clash.
 */
export function animation(kind: Animation, id: string, width: number, height: number): Animated {
  if (kind === "none") return NONE;
  const gate = (css: string) => `@media (prefers-reduced-motion:no-preference){${css}}`;
  if (kind === "pulse") {
    return {
      css: gate(`@keyframes ${id}p{0%,100%{opacity:1}50%{opacity:.62}}.${id}a{animation:${id}p 2s ease-in-out infinite}`),
      wrap: (b) => `<g class="${id}a">${b}</g>`,
      overlay: "",
    };
  }
  if (kind === "blink") {
    return {
      css: gate(`@keyframes ${id}b{0%,55%,100%{opacity:1}70%,85%{opacity:.25}}.${id}a{animation:${id}b 1.8s steps(1,end) infinite}`),
      wrap: (b) => `<g class="${id}a">${b}</g>`,
      overlay: "",
    };
  }
  // shimmer: a soft highlight sweeps across the badge
  return {
    css: gate(`@keyframes ${id}s{from{transform:translateX(-70px)}to{transform:translateX(${width + 30}px)}}.${id}a{animation:${id}s 2.8s ease-in-out infinite}`),
    wrap: (b) => b,
    overlay:
      `<defs><linearGradient id="${id}sg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
      `<rect class="${id}a" x="0" y="0" width="40" height="${height}" fill="url(#${id}sg)" transform="translate(-70 0)" opacity="1"/>`,
  };
}
