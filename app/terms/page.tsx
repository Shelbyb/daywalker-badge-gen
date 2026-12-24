import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { featureEnabled } from "@/lib/features";

export const metadata: Metadata = { title: "Terms of Service" };
export const instant = false;

export default async function TermsPage() {
  await connection();
  if (!featureEnabled("legal")) notFound();
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 leading-7">
      <p className="mb-3 text-sm font-medium text-accent">Draft for review</p>
      <h1 className="mb-2 text-3xl font-bold">Terms of Service</h1>
      <p className="mb-10 text-sm text-muted">Effective date: December 24, 2026</p>

      <div className="space-y-8">
        <section><h2 className="mb-2 text-xl font-semibold">Using Badgesmith</h2><p>Badgesmith lets you design and request README badges. By using the site, you agree to use it lawfully and in a way that does not interfere with the service or other users.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Acceptable use</h2><p>Do not use Badgesmith to probe private systems, submit malicious or unlawful content, evade access controls, abuse upstream services, or generate traffic intended to disrupt the service. We may limit or block requests that appear abusive.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Third-party data</h2><p>Live badge values come from third-party services and may be delayed, incomplete, unavailable, or inaccurate. Badgesmith does not guarantee the accuracy, availability, or continued support of any upstream source.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">User-provided URLs and content</h2><p>You are responsible for URLs, labels, links, and other values you submit. Do not submit secrets or confidential information. Generated badges are public when their URLs are shared and may be cached by browsers, CDNs, and README proxies.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Availability and changes</h2><p>The service is provided on an as-available basis. Features, sources, limits, and URLs may change or be discontinued. We may suspend access to protect the service or respond to abuse.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Disclaimer and liability</h2><p>To the extent permitted by law, Badgesmith is provided without warranties, and the operator is not liable for indirect, incidental, or consequential losses arising from use of the service.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Contact</h2><p>Questions about these terms may be sent {featureEnabled("contact") ? <>through our <a className="text-accent underline" href="/contact">contact form</a>.</> : "using the contact method provided by the site operator."}</p></section>
      </div>
    </main>
  );
}
