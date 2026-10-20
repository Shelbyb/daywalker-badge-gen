import { Suspense } from "react";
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
      <h1 className="text-2xl font-bold">Editor</h1>
      <p className="mb-6 mt-1 text-sm text-muted">Design a badge, then copy it. The page URL always reflects your badge, so you can share it.</p>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-xl border border-line bg-surface" />}>
        <EditorFromUrl searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
