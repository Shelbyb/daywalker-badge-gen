"use client";

import { specToPath } from "@/lib/recipe";
import { STYLE_IDS, type BadgeSpec, type StyleId } from "@/lib/render/types";

/** Grid of every style, each rendered with the current segments so you see your own text. */
export function StylePicker({ spec, onPick }: { spec: BadgeSpec; onPick: (s: StyleId) => void }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {STYLE_IDS.map((id) => (
        <button
          key={id}
          onClick={() => onPick(id)}
          aria-pressed={spec.style === id}
          className={`flex items-center justify-between gap-3 rounded-lg border bg-surface px-3 py-2 text-left transition ${spec.style === id ? "border-accent ring-1 ring-accent" : "border-line hover:border-muted"}`}
        >
          <span className="font-mono text-xs text-muted">{id}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={specToPath({ ...spec, style: id })} alt="" className="max-w-[60%] object-contain" loading="lazy" />
        </button>
      ))}
    </div>
  );
}
