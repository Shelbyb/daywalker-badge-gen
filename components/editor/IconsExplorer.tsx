"use client";

import Link from "next/link";
import { useState } from "react";
import { IconBrowser } from "./IconBrowser";

export function IconsExplorer() {
  const [slug, setSlug] = useState<string>();
  const editor = slug ? `/editor?p=${encodeURIComponent(`/b/gradient/built_with/badge.svg?c=,6366f1&i=,${slug}`)}` : "";
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      {slug && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface p-3 text-sm">
          <code className="font-mono">{slug}</code>
          <button type="button" className="rounded-lg border border-line px-3 py-1 hover:border-muted" onClick={() => navigator.clipboard.writeText(slug).catch(() => {})}>
            Copy name
          </button>
          <Link href={editor} className="text-accent hover:underline">
            Use in editor
          </Link>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/b/gradient/built_with/badge.svg?c=,6366f1&i=,${slug}`} alt="Preview of this icon in a badge" className="ml-auto" />
        </div>
      )}
      <IconBrowser onPick={setSlug} selected={slug} />
    </div>
  );
}
