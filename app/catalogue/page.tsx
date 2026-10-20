import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { PAGE_SIZE, brandBadgePath, searchIcons } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Badge catalogue: languages, frameworks and tools",
  description: "Ready-made README badges for thousands of languages, frameworks and tools in their brand colours. Pick one, pick a style, copy.",
  alternates: { canonical: "/catalogue" },
};

function Skeleton() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4" aria-busy="true">
      {Array.from({ length: 12 }, (_, i) => (
        <li key={i} className="h-16 animate-pulse rounded-xl border border-line bg-surface" />
      ))}
    </ul>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/catalogue">["searchParams"] }) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.slice(0, 40) : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const { total, items } = searchIcons(q, page);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const href = (p: number) => `/catalogue?${new URLSearchParams({ ...(q ? { q } : {}), page: String(p) })}`;
  return (
    <>
      <p className="mb-3 text-sm text-muted">
        {total.toLocaleString()} tools{q ? ` matching “${q}”` : ""}
      </p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {items.map((i) => (
          <li key={i.slug}>
            <Link href={`/catalogue/${i.slug}`} className="flex h-16 items-center justify-center rounded-xl border border-line bg-surface hover:border-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brandBadgePath(i.slug)!} alt={i.title} loading="lazy" />
            </Link>
          </li>
        ))}
      </ul>
      <nav className="mt-6 flex items-center justify-between text-sm" aria-label="Pagination">
        {page > 1 ? <Link href={href(page - 1)}>← Previous</Link> : <span />}
        <span className="text-muted">
          Page {page} of {pages}
        </span>
        {page < pages ? <Link href={href(page + 1)}>Next →</Link> : <span />}
      </nav>
    </>
  );
}

export default function CataloguePage(props: PageProps<"/catalogue">) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold">Catalogue</h1>
      <p className="mb-4 mt-1 text-sm text-muted">Ready-made badges for languages, frameworks and tools, in their brand colours.</p>
      <form action="/catalogue" className="mb-6 flex gap-2">
        <input name="q" placeholder="Search e.g. react, docker…" className="w-full max-w-sm rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent" />
        <button className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white">Search</button>
      </form>
      {/* The shell above is static; results stream in per query. */}
      <Suspense fallback={<Skeleton />}>
        <Results searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
