#!/usr/bin/env node
/**
 * Packs a Font Awesome npm package (Pro or Free) into compact JSON for the badge renderer.
 *
 *   FA_SRC=/path/to/@fortawesome/fontawesome-pro node scripts/fa-pack.mjs
 *
 * Output (gitignored) goes to ./fa-data:
 *   meta.json        { version, pro, styles }
 *   index.json       [{ n: name, l: label, t: searchTerms, s: [styles] }]
 *   svg/<style>.json { name: [w, h, "d", "~d-secondary", ...] }   ("~" = secondary duotone layer)
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parse } from "yaml";

const root = process.cwd();
const candidates = [
  process.env.FA_SRC,
  join(root, ".fa-src"),
  join(root, "node_modules/@fortawesome/fontawesome-pro"),
  join(root, "node_modules/@fortawesome/fontawesome-free"),
].filter(Boolean);
const src = candidates.map((p) => resolve(p)).find((p) => existsSync(join(p, "svgs")));
if (!src) {
  console.warn("[fa-pack] no Font Awesome package found, skipping (icons fa-* will be unavailable)");
  process.exit(0);
}

const pkg = JSON.parse(readFileSync(join(src, "package.json"), "utf8"));
const pro = /pro/i.test(pkg.name);
const out = join(root, process.env.FA_OUT ?? "fa-data");
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "svg"), { recursive: true });

const styles = readdirSync(join(src, "svgs"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

const unescape = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"');

function parseSvg(raw) {
  const vb = /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/.exec(raw);
  if (!vb) return null;
  const paths = [];
  for (const m of raw.matchAll(/<path\b([^>]*)\/?>/g)) {
    const d = /\sd="([^"]+)"/.exec(m[1]);
    if (!d) continue;
    paths.push((/class="fa-secondary"/.test(m[1]) ? "~" : "") + unescape(d[1]));
  }
  return paths.length ? [Number(vb[1]), Number(vb[2]), ...paths] : null;
}

const namesByStyle = {};
let total = 0;
for (const style of styles) {
  const dir = join(src, "svgs", style);
  const pack = {};
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".svg")) continue;
    const entry = parseSvg(readFileSync(join(dir, f), "utf8"));
    if (entry) pack[f.slice(0, -4)] = entry;
  }
  namesByStyle[style] = Object.keys(pack);
  writeFileSync(join(out, "svg", `${style}.json`), JSON.stringify(pack));
  total += Object.keys(pack).length;
}

// Search index: labels and terms from icons.yml when present.
let meta = {};
const ymlPath = join(src, "metadata", "icons.yml");
if (existsSync(ymlPath)) meta = parse(readFileSync(ymlPath, "utf8"));
const names = new Set(Object.values(namesByStyle).flat());
const index = [...names].sort().map((n) => {
  const m = meta[n] ?? {};
  const terms = [...(m.search?.terms ?? []), ...(m.aliases?.names ?? [])].map(String).join(" ").toLowerCase();
  return { n, l: String(m.label ?? n.replace(/-/g, " ")), t: terms, s: styles.filter((s) => namesByStyle[s].includes(n)) };
});
writeFileSync(join(out, "index.json"), JSON.stringify(index));
writeFileSync(join(out, "meta.json"), JSON.stringify({ version: pkg.version, pro, styles }));
console.log(`[fa-pack] ${pkg.name}@${pkg.version}: ${index.length} icons, ${total} glyphs, ${styles.length} styles -> ${out}`);
