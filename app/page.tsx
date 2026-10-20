import { STYLE_IDS } from "@/lib/render/types";

const SAMPLES: Record<string, string> = {
  flatplus: "build/passing?c=,2ea44f&i=github",
  gradient: "status/stable?c=,6366f1",
  outline: "node/%E2%89%A5_20?c=2f9e44",
  pill: "docs/online?c=7048e8",
  glossy: "deploy/live?c=2b8a3e",
  neon: "uptime/99.98%25?c=,39ff14",
  retro: "made_with/coffee?c=,ff8fab",
  minimal: "build/passing?c=2ea44f",
  ribbon: "step_1/install/configure?c=1971c2",
  terminal: "node/20.x/npm/10.2",
};

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">Badgesmith</h1>
      <p className="mt-2 text-muted">Ten self-hosted badge styles.</p>
      <ul className="mt-8 space-y-4">
        {STYLE_IDS.map((s) => (
          <li key={s} className="flex items-center gap-4 rounded-xl border border-line bg-surface p-4">
            <span className="w-24 font-mono text-sm text-muted">{s}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/b/${s}/${SAMPLES[s].replace("?", ".svg?")}`} alt={`${s} sample`} />
          </li>
        ))}
      </ul>
    </main>
  );
}
