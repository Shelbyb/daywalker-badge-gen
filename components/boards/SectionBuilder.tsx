"use client";
import { useMemo, useState } from "react";
import type { Board } from "@/lib/boards";
import { buildSnippets } from "@/lib/snippets";

const key = "badgesmith.brand-kit.v1";
export function SectionBuilder({ board, onChange }: { board: Board; onChange: (board: Board) => void }) {
  const [gap, setGap] = useState(8); const [grid, setGrid] = useState(false); const [align, setAlign] = useState("center"); const [dark, setDark] = useState(false); const [drag, setDrag] = useState<string | null>(null);
  const [brand, setBrand] = useState(() => { try { return typeof window === "undefined" ? {} : JSON.parse(localStorage.getItem(key) ?? "{}"); } catch { return {}; } });
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  const urls = board.items.map((i) => origin + i.path);
  const markdown = board.items.map((i) => buildSnippets(origin + i.path, i.alt).markdown).join("\n");
  const html = board.items.map((i) => buildSnippets(origin + i.path, i.alt).html).join("\n");
  const jsx = board.items.map((i) => buildSnippets(origin + i.path, i.alt).react).join("\n");
  const hosted = `${origin}/collection?items=${typeof window === "undefined" ? "" : btoa(JSON.stringify(board.items)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}&gap=${gap}`;
  const copy = (value: string) => navigator.clipboard.writeText(value).catch(() => {});
  const reorder = (target: string) => { if (!drag || drag === target) return; const items = [...board.items]; const a = items.findIndex((i) => i.id === drag); const b = items.findIndex((i) => i.id === target); const [item] = items.splice(a, 1); items.splice(b, 0, item); onChange({ ...board, items }); setDrag(null); };
  const style = useMemo(() => ({ display: grid ? "grid" : "flex", gridTemplateColumns: grid ? "repeat(auto-fit,minmax(150px,1fr))" : undefined, gap: `${gap}px`, alignItems: align, justifyContent: align }), [gap, grid, align]);
  return <section className="mt-5 rounded-xl border border-line bg-background p-4"><div className="mb-3 flex flex-wrap items-center gap-2"><strong>Section builder</strong><button className="rounded border border-line px-2 py-1 text-xs" onClick={() => setGrid(!grid)}>{grid ? "Use row" : "Use grid"}</button><label className="text-xs">Gap <input className="w-12 rounded border border-line bg-surface px-1" type="number" value={gap} onChange={e => setGap(Number(e.target.value))} /></label><select className="rounded border border-line bg-surface px-2 py-1 text-xs" value={align} onChange={e => setAlign(e.target.value)}><option>start</option><option>center</option><option>end</option></select><button className="rounded border border-line px-2 py-1 text-xs" onClick={() => setDark(!dark)}>{dark ? "Light preview" : "Dark preview"}</button></div>
    <div className={`rounded border border-line p-4 ${dark ? "bg-[#111827]" : "bg-white"}`} style={style}>{board.items.map((item) => <div key={item.id} draggable onDragStart={() => setDrag(item.id)} onDragOver={e => e.preventDefault()} onDrop={() => reorder(item.id)} title="Drag to reorder"><img src={item.path} alt={item.alt} /></div>)}</div>
    <div className="mt-3 flex flex-wrap gap-2"><button className="rounded bg-accent px-2 py-1 text-xs text-white" onClick={() => copy(markdown)}>Copy Markdown</button><button className="rounded border border-line px-2 py-1 text-xs" onClick={() => copy(html)}>Copy HTML</button><button className="rounded border border-line px-2 py-1 text-xs" onClick={() => copy(jsx)}>Copy JSX</button><button className="rounded border border-line px-2 py-1 text-xs" onClick={() => copy(urls.join("\n"))}>Copy URLs</button><button className="rounded border border-line px-2 py-1 text-xs" onClick={() => copy(hosted)}>Copy hosted image URL</button></div>
    <details className="mt-3"><summary className="cursor-pointer text-xs text-muted">Brand kit</summary><div className="mt-2 flex flex-wrap items-center gap-2 text-xs"><label>Primary <input type="color" value={brand.primary ?? "#6366f1"} onChange={e => { const next = { ...brand, primary: e.target.value }; setBrand(next); localStorage.setItem(key, JSON.stringify(next)); }} /></label><label>Style <input className="rounded border border-line bg-surface px-2 py-1" value={brand.style ?? "gradient"} onChange={e => { const next = { ...brand, style: e.target.value }; setBrand(next); localStorage.setItem(key, JSON.stringify(next)); }} /></label><span className="text-muted">Saved locally and applied to future designs.</span></div></details>
  </section>;
}
