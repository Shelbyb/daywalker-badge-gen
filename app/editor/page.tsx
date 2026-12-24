import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Editor } from "@/components/editor/Editor";
import { parseRecipe } from "@/lib/recipe";
import type { BadgeSpec } from "@/lib/render/types";

export const metadata: Metadata = {
  title: "Badge editor: design and copy README badges",
  description: "Pick a style, set colours and icons, add live GitHub, npm or PyPI data, then copy Markdown, HTML or a URL. No signup.",
  alternates: { canonical: "/editor" },
};

const DEFAULT: BadgeSpec = {
  style: "gradient",
  segments: [{ text: "status" }, { text: "stable", color: "#6366f1" }],
  theme: "auto",
  animate: "none",
};

/** Reads ?p= (a /b/… badge path) so every editor state is shareable. Streams in behind the static shell. */
async function EditorFromUrl({ searchParams }: { searchParams: PageProps<"/editor">["searchParams"] }) {
  const sp = await searchParams;
  const p = typeof sp.p === "string" ? sp.p : "";
  let initial = DEFAULT;
  const m = /^\/b\/([a-z]+)\/([^?]+)(?:\?(.*))?$/.exec(p);
  if (m) {
    const spec = parseRecipe(m[1], m[2].split("/").map(decodeURIComponent), new URLSearchParams(m[3] ?? ""));
    if (spec) initial = spec;
  }
  return <Editor initial={initial} />;
}

export default function EditorPage(props: PageProps<"/editor">) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-semibold text-accent">Badge workspace</p><h1 className="text-3xl font-bold tracking-tight">Design a badge that belongs to you.</h1><p className="mt-1 text-sm text-muted">Tune the preview, choose a source, and copy production-ready code.</p></div><Link href="/boards" className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium hover:border-accent">Open section builder →</Link></div>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-xl border border-line bg-surface" />}>
        <EditorFromUrl searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
