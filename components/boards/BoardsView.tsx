"use client";

import { useRef, useSyncExternalStore } from "react";
import { sanitize, uid, useBoards, writeBoards, type Board } from "@/lib/boards";
import { buildSnippets } from "@/lib/snippets";
import { BADGE_PACK_PRESETS, presetBoard } from "@/lib/presets";
import { SectionBuilder } from "./SectionBuilder";

const noop = () => () => {};
const btn = "rounded-lg border border-line px-3 py-1.5 text-sm hover:border-muted";

export function BoardsView() {
  const boards = useBoards();
  const origin = useSyncExternalStore(noop, () => window.location.origin, () => "");
  const fileRef = useRef<HTMLInputElement>(null);

  const update = (id: string, fn: (b: Board) => Board) => writeBoards(boards.map((b) => (b.id === id ? fn(b) : b)));

  function exportJson() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(boards, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "badgesmith-boards.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importJson(file: File) {
    try {
      const imported = sanitize(JSON.parse(await file.text())).map((b) => ({ ...b, id: uid() }));
      writeBoards([...boards, ...imported]);
    } catch {
      alert("That file isn't a valid boards export.");
    }
  }

  function addPreset(id: string) {
    const preset = BADGE_PACK_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    const repo = prompt("Repository (owner/name)", "owner/repository") ?? "owner/repository";
    const next = presetBoard(preset, { repo });
    writeBoards([...boards, next]);
  }

  function importBadge() { const raw = prompt("Paste a Badgesmith or Shields.io badge URL"); if (!raw) return; try { const u = new URL(raw); if (!/^\/(b|s)\//.test(u.pathname)) throw new Error(); const item = { id: uid(), path: u.pathname + u.search, alt: u.pathname.split("/").filter(Boolean).at(-1)?.replace(/\.svg$/, "") ?? "badge" }; writeBoards(boards.length ? boards.map((b, i) => i === 0 ? { ...b, items: [...b.items, item] } : b) : [{ id: uid(), name: "Imported badges", items: [item] }]); } catch { alert("That does not look like a supported badge URL."); } }

  const markdown = (b: Board) => b.items.map((i) => buildSnippets(origin + i.path, i.alt).markdown).join("\n");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button className={btn} onClick={() => writeBoards([...boards, { id: uid(), name: `Board ${boards.length + 1}`, items: [] }])}>
          New board
        </button>
        <button className={btn} onClick={exportJson} disabled={!boards.length}>
          Export JSON
        </button>
        <button className={btn} onClick={() => fileRef.current?.click()}>
          Import JSON
        </button>
        <button className={btn} onClick={importBadge}>Import badge URL</button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
      </div>

      <section className="rounded-xl border border-line bg-surface p-4">
        <h2 className="font-semibold">Create a badge pack</h2>
        <p className="mt-1 text-sm text-muted">Start with a coordinated README section, then edit or remove individual badges.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {BADGE_PACK_PRESETS.map((preset) => <button key={preset.id} className="rounded-lg border border-line p-3 text-left hover:border-accent" onClick={() => addPreset(preset.id)}><span className="block text-sm font-medium">{preset.name}</span><span className="text-xs text-muted">{preset.description}</span></button>)}
        </div>
      </section>

      {!boards.length && <p className="text-muted">No boards yet. Build a badge in the editor and press “Save to board”.</p>}

      {boards.map((b) => (
        <section key={b.id} className="rounded-xl border border-line bg-surface p-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <input
              aria-label="Board name"
              className="rounded-lg border border-transparent bg-transparent px-2 py-1 text-lg font-semibold hover:border-line focus:border-accent focus:outline-none"
              value={b.name}
              onChange={(e) => update(b.id, (x) => ({ ...x, name: e.target.value }))}
            />
            <span className="flex-1" />
            <button className={btn} disabled={!b.items.length} onClick={() => navigator.clipboard.writeText(markdown(b)).catch(() => {})}>
              Copy all as Markdown
            </button>
            <button className={btn} onClick={() => confirm(`Delete “${b.name}”?`) && writeBoards(boards.filter((x) => x.id !== b.id))}>
              Delete
            </button>
          </div>
          {!b.items.length && <p className="text-sm text-muted">Empty.</p>}
          <ul className="flex flex-wrap gap-3">
            {b.items.map((i) => (
              <li key={i.id} className="group relative flex items-center gap-1 rounded-lg border border-line bg-background p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.path} alt={i.alt} />
                <a className="text-xs text-muted hover:text-foreground" href={`/editor?p=${encodeURIComponent(i.path)}`} title="Open in editor">
                  edit
                </a>
                <button className="text-muted hover:text-foreground" aria-label="Remove badge" onClick={() => update(b.id, (x) => ({ ...x, items: x.items.filter((y) => y.id !== i.id) }))}>
                  ×
                </button>
              </li>
            ))}
          </ul>
          {!!b.items.length && <SectionBuilder board={b} onChange={(next) => writeBoards(boards.map((x) => x.id === next.id ? next : x))} />}
        </section>
      ))}
    </div>
  );
}
