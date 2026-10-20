"use client";

import { useRef, useState } from "react";
import { IconBrowser } from "./IconBrowser";

/** Icon slug input with a "Browse" button that opens the icon browser in a modal dialog. */
export function IconPicker({ value, onChange, className }: { value: string; onChange: (slug: string | undefined) => void; className: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex gap-2">
      <input className={className} placeholder="icon: github, fa-solid-rocket…" value={value} onChange={(e) => onChange(e.target.value.trim().toLowerCase() || undefined)} />
      <button type="button" className="shrink-0 rounded-lg border border-line px-3 text-sm hover:border-muted" onClick={() => {
          setOpen(true);
          ref.current?.showModal();
        }}>
        Browse
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        className="m-auto h-[80vh] w-[min(720px,94vw)] rounded-xl border border-line bg-background p-4 text-foreground backdrop:bg-black/50"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
      >
        <div className="flex h-full flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Choose an icon</h3>
            <button type="button" aria-label="Close" className="px-2 text-xl text-muted hover:text-foreground" onClick={() => ref.current?.close()}>
              ×
            </button>
          </div>
          {open && (
            <IconBrowser
              selected={value}
              onPick={(slug) => {
                onChange(slug);
                ref.current?.close();
              }}
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
