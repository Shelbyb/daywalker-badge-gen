"use client";

import { useEffect, useMemo, useState } from "react";
import { LIMITS, optionsQuery, specToPath } from "@/lib/recipe";
import { ANIMATIONS, THEMES, type BadgeSpec, type Segment } from "@/lib/render/types";
import { PROVIDERS, PROVIDER_MAP, type ProviderDefinition } from "@/lib/provider-catalogue";
import { IconPicker } from "./IconPicker";
import { SaveToBoard } from "./SaveToBoard";
import { SnippetTabs } from "./SnippetTabs";
import { StylePicker } from "./StylePicker";
import { BADGE_PACK_PRESETS } from "@/lib/presets";

type Mode = "static" | "live";
type SourceId = keyof typeof PROVIDER_MAP | "json" | "series";
const SOURCE_HELP: Record<string, ProviderDefinition> = { ...PROVIDER_MAP, json: { id: "json", label: "Public JSON", metrics: [], argsLabel: "", placeholder: "", category: "custom" }, series: { id: "series", label: "Custom series", metrics: [], argsLabel: "", placeholder: "", category: "custom" } };
const SOURCE_IDS = [...PROVIDERS.map((provider) => provider.id), "json", "series"] as SourceId[];

const input = "w-full rounded-lg border border-line bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-accent";
const label = "mb-1 block text-xs font-medium text-muted";

export function Editor({ initial }: { initial: BadgeSpec }) {
  const [spec, setSpec] = useState<BadgeSpec>(initial);
  const [mode, setMode] = useState<Mode>("static");
  const [source, setSource] = useState<SourceId>("github");
  const [metric, setMetric] = useState("stars");
  const [args, setArgs] = useState("vercel/next.js");
  const [jsonUrl, setJsonUrl] = useState("");
  const [jsonPath, setJsonPath] = useState("$.version");
  const [seriesText, setSeriesText] = useState("");
  const [scaleT, setScaleT] = useState("");
  const [scaleC, setScaleC] = useState("");

  const staticPath = useMemo(() => specToPath(spec), [spec]);

  const livePath = useMemo(() => {
    const q = optionsQuery({ ...spec, segments: spec.segments.slice(0, 2).map((s) => ({ ...s, series: undefined })) });
    q.set("style", spec.style);
    let p: string;
    if (source === "json") {
      q.set("url", jsonUrl);
      q.set("path", jsonPath);
      p = `/s/json/${encodeURIComponent(metric.replace(/ /g, "_") || "value")}`;
    } else if (source === "series") {
      q.set("v", seriesText);
      p = `/s/series/${encodeURIComponent(metric.replace(/ /g, "_") || "value")}`;
    } else if (source === "website") {
      p = `/s/website/${encodeURIComponent(metric)}/${encodeURIComponent(args)}`;
    } else {
      p = `/s/${source}/${encodeURIComponent(metric)}/${args.split("/").filter(Boolean).map(encodeURIComponent).join("/")}`;
    }
    return `${p}?${q}`;
  }, [spec, source, metric, args, jsonUrl, jsonPath, seriesText]);

  const base = mode === "static" ? staticPath : livePath;
  // Colour by value: only added when both fields look usable (n thresholds, n+1 colours).
  const scaleOk = scaleT.trim() !== "" && scaleC.split(",").length === scaleT.split(",").length + 1;
  const path = scaleOk ? `${base}${base.includes("?") ? "&" : "?"}${new URLSearchParams({ ts: scaleT.replace(/\s/g, ""), tc: scaleC.replace(/\s/g, "").replace(/#/g, "") })}` : base;

  // Keep the URL shareable: the full recipe lives in ?p=
  useEffect(() => {
    const t = setTimeout(() => window.history.replaceState(null, "", `?p=${encodeURIComponent(path)}`), 250);
    return () => clearTimeout(t);
  }, [path]);

  const patch = (p: Partial<BadgeSpec>) => setSpec((s) => ({ ...s, ...p }));
  const patchSeg = (i: number, p: Partial<Segment>) =>
    setSpec((s) => ({ ...s, segments: s.segments.map((seg, idx) => (idx === i ? { ...seg, ...p } : seg)) }));
  const lastSeries = spec.segments.at(-1)?.series?.join(",") ?? "";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        <section className="rounded-xl border border-line bg-surface p-4">
          <h2 className="mb-1 text-sm font-semibold">Start from a preset</h2>
          <p className="mb-3 text-xs text-muted">Apply a visual direction without losing control of the individual settings.</p>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["Default", "A clean gradient status badge", { style: "gradient", segments: [{ text: "status" }, { text: "stable", color: "#6366f1" }] }],
              ["Terminal", "Great for developer tooling", { style: "terminal", segments: [{ text: "build" }, { text: "passing", color: "#2ea44f", icon: "github" }] }],
              ["Neon", "High-contrast monitoring badge", { style: "neon", segments: [{ text: "uptime" }, { text: "99.98%", color: "#39ff14" }] }],
            ].map(([name, description, value]) => (
              <button key={String(name)} className="rounded-lg border border-line p-3 text-left hover:border-accent" onClick={() => patch(value as Partial<BadgeSpec>)}>
                <span className="block text-sm font-medium">{String(name)}</span><span className="text-xs text-muted">{String(description)}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">Pack templates: {BADGE_PACK_PRESETS.map((p) => p.name).join(" · ")}</p>
        </section>
        <section aria-label="Preview" className="rounded-xl border border-line bg-surface p-6">
          <div className="flex min-h-16 items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={path} src={path} alt="Badge preview" />
          </div>
        </section>

        <section className="rounded-xl border border-line bg-surface p-4">
          <h2 className="mb-3 text-sm font-semibold">Style</h2>
          <StylePicker spec={spec} onPick={(style) => patch({ style })} />
        </section>
      </div>

      <div className="space-y-6">
        <section className="space-y-4 rounded-xl border border-line bg-surface p-4">
          <div className="flex gap-1 rounded-lg bg-background p-1 text-sm" role="tablist">
            {(["static", "live"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => setMode(m)}
                className={`flex-1 rounded-md px-3 py-1 ${mode === m ? "bg-surface font-medium shadow-sm" : "text-muted"}`}
              >
                {m === "static" ? "Static text" : "Live data"}
              </button>
            ))}
          </div>

          {mode === "static" ? (
            <>
              {spec.segments.map((seg, i) => (
                <div key={i} className="grid grid-cols-[1fr_auto] gap-2">
                  <div>
                    <label className={label}>{i === 0 ? "Label" : `Value ${i}`}</label>
                    <input className={input} maxLength={LIMITS.text} value={seg.text} onChange={(e) => patchSeg(i, { text: e.target.value })} />
                  </div>
                  <div className="flex items-end gap-1">
                    <input
                      type="color"
                      aria-label="Colour"
                      className="h-[34px] w-9 cursor-pointer rounded-lg border border-line bg-surface p-0.5"
                      value={seg.color ?? "#0969da"}
                      onChange={(e) => patchSeg(i, { color: e.target.value })}
                    />
                    {seg.color && (
                      <button className="h-[34px] px-1 text-xs text-muted hover:text-foreground" onClick={() => patchSeg(i, { color: undefined })} title="Reset colour">
                        reset
                      </button>
                    )}
                    {spec.segments.length > 2 && (
                      <button
                        className="h-[34px] px-1 text-muted hover:text-foreground"
                        aria-label="Remove segment"
                        onClick={() => patch({ segments: spec.segments.filter((_, idx) => idx !== i) })}
                      >
                        ×
                      </button>
                    )}
                  </div>
                  <div className="col-span-2">
                    <IconPicker className={input} value={seg.icon ?? ""} onChange={(icon) => patchSeg(i, { icon })} />
                  </div>
                </div>
              ))}
              {spec.segments.length < LIMITS.segments && (
                <button className="text-sm text-accent hover:underline" onClick={() => patch({ segments: [...spec.segments, { text: "value" }] })}>
                  + Add stacked value
                </button>
              )}
              <div>
                <label className={label}>Sparkline numbers on last segment (comma separated)</label>
                <input
                  className={input}
                  placeholder="3,5,4,8,6"
                  defaultValue={lastSeries}
                  onChange={(e) => {
                    const nums = e.target.value.split(",").map(Number).filter((n) => Number.isFinite(n) && e.target.value.trim() !== "").slice(0, LIMITS.series);
                    setSpec((s) => ({ ...s, segments: s.segments.map((seg, idx) => (idx === s.segments.length - 1 ? { ...seg, series: nums.length > 1 ? nums : undefined } : seg)) }));
                  }}
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className={label}>Source</label>
                <select
                  className={input}
                  value={source}
                  onChange={(e) => {
                    const s = e.target.value as SourceId;
                    setSource(s);
                    setMetric(SOURCE_HELP[s].metrics[0] ?? "value");
                    if (s === "website") setArgs("https://example.com");
                    else if (s === "json" || s === "series") setArgs("");
                  }}
                >
                  {SOURCE_IDS.map((s) => (
                    <option key={s} value={s}>{SOURCE_HELP[s].label}</option>
                  ))}
                </select>
              </div>
              {SOURCE_HELP[source].metrics.length ? (
                <div>
                  <label className={label}>Metric</label>
                  <select className={input} value={metric} onChange={(e) => setMetric(e.target.value)}>
                    {SOURCE_HELP[source].metrics.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className={label}>Label</label>
                  <input className={input} value={metric} onChange={(e) => setMetric(e.target.value)} />
                </div>
              )}
              {source !== "json" && source !== "series" && (
                <div>
                  <label className={label}>{SOURCE_HELP[source].argsLabel}</label>
                  <input className={input} placeholder={SOURCE_HELP[source].placeholder} value={args} onChange={(e) => setArgs(e.target.value)} />
                </div>
              )}
              {SOURCE_HELP[source].credentials && <p className="text-xs text-muted">{SOURCE_HELP[source].credentials}</p>}
              {source === "json" && (
                <>
                  <div>
                    <label className={label}>Public JSON URL (https)</label>
                    <input className={input} placeholder="https://example.com/data.json" value={jsonUrl} onChange={(e) => setJsonUrl(e.target.value)} />
                  </div>
                  <div>
                    <label className={label}>Path</label>
                    <input className={input} value={jsonPath} onChange={(e) => setJsonPath(e.target.value)} />
                  </div>
                </>
              )}
              {source === "series" && (
                <div>
                  <label className={label}>Numbers</label>
                  <input className={input} placeholder="1,4,2,6,5" value={seriesText} onChange={(e) => setSeriesText(e.target.value)} />
                </div>
              )}
              <div>
                <label className={label}>Value colour (optional)</label>
                <input type="color" className="h-[34px] w-12 rounded-lg border border-line bg-surface p-0.5" value={spec.segments[1]?.color ?? "#0969da"} onChange={(e) => patchSeg(1, { color: e.target.value })} />
              </div>
            </>
          )}

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={label}>Theme</label>
              <select className={input} value={spec.theme} onChange={(e) => patch({ theme: e.target.value as BadgeSpec["theme"] })}>
                {THEMES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={label}>Animation</label>
              <select className={input} value={spec.animate} onChange={(e) => patch({ animate: e.target.value as BadgeSpec["animate"] })}>
                {ANIMATIONS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={label}>Icon colour (optional)</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                className="h-[34px] w-12 rounded-lg border border-line bg-surface p-0.5"
                value={spec.segments.find((x) => x.iconColor)?.iconColor ?? "#ffffff"}
                onChange={(e) => setSpec((s) => ({ ...s, segments: s.segments.map((x) => ({ ...x, iconColor: e.target.value })) }))}
              />
              <button className="text-xs text-muted hover:text-foreground" onClick={() => setSpec((s) => ({ ...s, segments: s.segments.map((x) => ({ ...x, iconColor: undefined })) }))}>
                reset
              </button>
            </div>
          </div>
          <details>
            <summary className="cursor-pointer text-xs font-medium text-muted">Colour by value</summary>
            <div className="mt-2 space-y-2">
              <input className={input} placeholder="thresholds: 50,80" value={scaleT} onChange={(e) => setScaleT(e.target.value)} />
              <input className={input} placeholder="colours (one more than thresholds): red,orange,green" value={scaleC} onChange={(e) => setScaleC(e.target.value)} />
              <p className="text-xs text-muted">Below 50 is red, 50 to 79 orange, 80 and up green. Applies to the last value when it is a number.</p>
            </div>
          </details>
          <div>
            <label className={label}>Link (optional)</label>
            <input className={input} placeholder="https://…" value={spec.link ?? ""} onChange={(e) => patch({ link: e.target.value || undefined })} />
          </div>
        </section>

        <section className="rounded-xl border border-line bg-surface p-4">
          <SnippetTabs path={path} alt={spec.segments.map((s) => s.text).join(": ")} link={spec.link} />
          <div className="mt-4 border-t border-line pt-3">
            <SaveToBoard path={path} alt={spec.segments.map((s) => s.text).join(": ")} />
          </div>
        </section>
      </div>
    </div>
  );
}
