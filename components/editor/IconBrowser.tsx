"use client";

import { useEffect, useRef, useState } from "react";

interface Item {
  slug: string;
  label: string;
  w: number;
  h: number;
  paths: { d: string; o?: number }[];
}
interface Resp {
  total: number;
  pageSize: number;
  families: string[];
  fa: { version: string; pro: boolean } | null;
  items: Item[];
}

const FAMILY_LABEL: Record<string, string> = { simple: "Brands & tools (simple-icons)" };
const family = (f: string) => FAMILY_LABEL[f] ?? f.replace(/-/g, " ");

/** Searchable icon grid. Calls `onPick` with the slug to use in `i=`. */
export function IconBrowser({ onPick, selected }: { onPick: (slug: string) => void; selected?: string }) {
  const [q, setQ] = useState("");
  const [style, setStyle] = useState("");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<Item[]>([]);
  const [data, setData] = useState<Omit<Resp, "items"> | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState(false);
  const key = useRef("");

  // New query or family resets the list.
  const reset = (fn: () => void) => {
    fn();
    setPage(1);
    setItems([]);
  };

  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setBusy(true);
      setError(false);
      try {
        const params = new URLSearchParams({ q, page: String(page) });
        if (style) params.set("style", style);
        const res = await fetch(`/api/icons?${params}`, { signal: ctrl.signal });
        if (!res.ok) throw new Error(String(res.status));
        const { items: got, ...rest } = (await res.json()) as Resp;
        setData(rest);
        if (!style && rest.families.length) setStyle(rest.fa ? "solid" : "simple");
        const k = `${q}|${style}`;
        setItems((prev) => (page === 1 || key.current !== k ? got : [...prev, ...got]));
        key.current = k;
      } catch (e) {
        if ((e as Error).name !== "AbortError") setError(true);
      } finally {
        if (!ctrl.signal.aborted) setBusy(false);
      }
    }, q ? 200 : 0);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q, style, page]);

  const more = data ? items.length < data.total : false;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <input
          autoFocus
          type="search"
          placeholder="Search icons: rocket, github, chart…"
          aria-label="Search icons"
          className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent"
          value={q}
          onChange={(e) => reset(() => setQ(e.target.value))}
        />
        <select
          aria-label="Icon family"
          className="rounded-lg border border-line bg-surface px-2 py-2 text-sm"
          value={style}
          onChange={(e) => reset(() => setStyle(e.target.value))}
        >
          {(data?.families ?? ["simple"]).map((f) => (
            <option key={f} value={f}>
              {family(f)}
            </option>
          ))}
        </select>
      </div>
      <p className="text-xs text-muted" aria-live="polite">
        {data ? `${data.total.toLocaleString()} icons` : "Loading…"}
        {data?.fa ? ` · Font Awesome ${data.fa.pro ? "Pro" : "Free"} ${data.fa.version}` : ""}
      </p>
      {error && <p className="text-sm text-red-500">Couldn&apos;t load icons. Try again.</p>}
      <ul className="grid min-h-0 flex-1 grid-cols-[repeat(auto-fill,minmax(64px,1fr))] content-start gap-2 overflow-y-auto pr-1">
        {items.map((i) => (
          <li key={i.slug}>
            <button
              type="button"
              onClick={() => onPick(i.slug)}
              title={`${i.label} (${i.slug})`}
              aria-label={i.label}
              aria-pressed={selected === i.slug}
              className={`flex h-16 w-full flex-col items-center justify-center gap-1 rounded-lg border bg-surface p-1 hover:border-accent ${selected === i.slug ? "border-accent ring-1 ring-accent" : "border-line"}`}
            >
              <svg viewBox={`0 0 ${i.w} ${i.h}`} className="h-6 w-6" fill="currentColor" aria-hidden="true">
                {i.paths.map((p, n) => (
                  <path key={n} d={p.d} opacity={p.o} />
                ))}
              </svg>
              <span className="w-full truncate text-center text-[10px] text-muted">{i.label}</span>
            </button>
          </li>
        ))}
      </ul>
      {more && (
        <button type="button" disabled={busy} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-line py-2 text-sm hover:border-muted disabled:opacity-50">
          {busy ? "Loading…" : "Load more"}
        </button>
      )}
    </div>
  );
}
