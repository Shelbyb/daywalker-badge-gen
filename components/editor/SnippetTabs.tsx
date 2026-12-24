"use client";

import { useState, useSyncExternalStore } from "react";
import { buildSnippets, type Snippets } from "@/lib/snippets";

const TABS: { id: keyof Snippets; label: string }[] = [
  { id: "markdown", label: "Markdown" },
  { id: "html", label: "HTML" },
  { id: "url", label: "URL" },
  { id: "react", label: "React" },
  { id: "vue", label: "Vue" },
  { id: "astro", label: "Astro" },
];

const noop = () => () => {};

export function SnippetTabs({ path, alt, link }: { path: string; alt: string; link?: string }) {
  const origin = useSyncExternalStore(noop, () => window.location.origin, () => "");
  const [tab, setTab] = useState<keyof Snippets>("markdown");
  const [copied, setCopied] = useState(false);
  const code = buildSnippets(origin + path, alt, link || undefined)[tab];

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard blocked: the text is still selectable */
    }
  }

  return (
    <div>
      <div role="tablist" aria-label="Copy format" className="flex flex-wrap gap-1 border-b border-line pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`-mb-px rounded-t-md border-b-2 px-2 py-1.5 text-xs sm:px-3 sm:text-sm ${tab === t.id ? "border-accent text-foreground" : "border-transparent text-muted hover:text-foreground"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <pre className="mt-3 overflow-x-auto rounded-lg border border-line bg-background p-3 font-mono text-xs whitespace-pre-wrap break-all">{code}</pre>
      <button onClick={copy} className="mt-2 rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white hover:opacity-90">
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}
