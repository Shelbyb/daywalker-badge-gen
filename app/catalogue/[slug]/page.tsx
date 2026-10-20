import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { POPULAR, stylesFor } from "@/lib/catalogue";
import { JsonLd } from "@/components/JsonLd";
import { getIcon } from "@/lib/icons";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return POPULAR.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalogue/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const icon = getIcon(slug);
  if (!icon) return { title: "Not found", robots: { index: false } };
  const title = `${icon.title} badge for your README`;
  const description = `Add a ${icon.title} badge to your README in ten styles: flat, gradient, outline, pill, glossy, neon, retro, minimal, ribbon and terminal. Free, copy as Markdown or HTML.`;
  return { title, description, alternates: { canonical: `/catalogue/${slug}` }, openGraph: { title, description, url: `/catalogue/${slug}` } };
}

async function Detail({ params }: { params: PageProps<"/catalogue/[slug]">["params"] }) {
  const { slug } = await params;
  const data = stylesFor(slug);
  if (!data) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Catalogue", item: `${SITE_URL}/catalogue` },
            { "@type": "ListItem", position: 3, name: data.icon.title, item: `${SITE_URL}/catalogue/${slug}` },
          ],
        }}
      />
      <h1 className="text-2xl font-bold">{data.icon.title} README badges</h1>
      <p className="mb-6 mt-1 text-sm text-muted">Pick a style, then open it in the editor to tweak and copy.</p>
      <ul className="space-y-3">
        {data.variants.map((v) => (
          <li key={v.style} className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4">
            <span className="w-24 font-mono text-xs text-muted">{v.style}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.path} alt={`${data.icon.title} badge, ${v.style} style`} />
            <Link href={`/editor?p=${encodeURIComponent(v.path)}`} className="text-sm text-accent hover:underline">
              Open in editor
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function CatalogueDetail(props: PageProps<"/catalogue/[slug]">) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/catalogue" className="mb-4 inline-block text-sm text-muted hover:text-foreground">
        ← Catalogue
      </Link>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-xl border border-line bg-surface" />}>
        <Detail params={props.params} />
      </Suspense>
    </main>
  );
}
