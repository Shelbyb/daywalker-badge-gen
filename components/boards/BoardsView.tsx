"use client";

import { useRef, useSyncExternalStore } from "react";
import { sanitize, uid, useBoards, writeBoards, type Board } from "@/lib/boards";
import { buildSnippets } from "@/lib/snippets";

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
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
      </div>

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
        </section>
      ))}
    </div>
  );
}
