"use client";

import { useState } from "react";
import { addToBoard, useBoards } from "@/lib/boards";

export function SaveToBoard({ path, alt }: { path: string; alt: string }) {
  const boards = useBoards();
  const [target, setTarget] = useState("new");
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex items-center gap-2 text-sm">
      <select aria-label="Board" className="rounded-lg border border-line bg-surface px-2 py-1.5" value={target} onChange={(e) => setTarget(e.target.value)}>
        <option value="new">{boards.length ? "New board" : "My badges (new)"}</option>
        {boards.map((b) => (
          <option key={b.id} value={b.id}>
            {b.name}
          </option>
        ))}
      </select>
      <button
        className="rounded-lg border border-line px-3 py-1.5 hover:border-muted"
        onClick={() => {
          addToBoard(target, { path, alt }, boards);
          setSaved(true);
          setTimeout(() => setSaved(false), 1400);
        }}
      >
        {saved ? "Saved" : "Save to board"}
      </button>
    </div>
  );
}
