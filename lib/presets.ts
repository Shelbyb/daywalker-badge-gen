import type { Board } from "./boards";

export type BadgePackPreset = {
  id: string;
  name: string;
  description: string;
  items: Array<{ path: string; alt: string }>;
};

export const BADGE_PACK_PRESETS: BadgePackPreset[] = [
  { id: "opensource", name: "Open source project", description: "The essentials for a public repository.", items: [
    { path: "/s/github/actions/{repo}.svg?style=pill", alt: "build" },
    { path: "/s/codecov/coverage/{repo}.svg?style=pill", alt: "coverage" },
    { path: "/s/github/stars/{repo}.svg?style=gradient", alt: "stars" },
    { path: "/s/github/license/{repo}.svg?style=outline", alt: "license" },
    { path: "/s/github/release/{repo}.svg?style=flatplus", alt: "release" },
  ] },
  { id: "npm", name: "npm package", description: "Version, downloads, types and license.", items: [
    { path: "/s/npm/version/{package}.svg?style=pill", alt: "npm version" },
    { path: "/s/npm/downloads/{package}.svg?style=gradient", alt: "downloads" },
    { path: "/s/npm/types/{package}.svg?style=outline", alt: "types" },
    { path: "/s/npm/license/{package}.svg?style=flatplus", alt: "license" },
  ] },
  { id: "service", name: "Live service", description: "A compact health and deployment row.", items: [
    { path: "/s/website/status/{url}.svg?style=neon", alt: "status" },
    { path: "/b/terminal/deploy/live.svg?c=,2ea44f", alt: "deploy" },
    { path: "/b/outline/api/healthy.svg?c=,2ea44f", alt: "api" },
  ] },
];

export function presetBoard(preset: BadgePackPreset, values: { repo?: string; package?: string; url?: string }): Board {
  const replace = (path: string) => path.replace("{repo}", values.repo ?? "owner/repository").replace("{package}", values.package ?? "package-name").replace("{url}", encodeURIComponent(values.url ?? "https://example.com"));
  return { id: Math.random().toString(36).slice(2, 9), name: preset.name, items: preset.items.map((item) => ({ id: Math.random().toString(36).slice(2, 9), path: replace(item.path), alt: item.alt })) };
}
