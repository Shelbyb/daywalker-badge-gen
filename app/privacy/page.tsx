import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { featureEnabled } from "@/lib/features";

export const metadata: Metadata = { title: "Privacy Policy" };
export const instant = false;

export default async function PrivacyPage() {
  await connection();
  if (!featureEnabled("privacy")) notFound();
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 leading-7">
      <p className="mb-3 text-sm font-medium text-accent">Draft for review</p>
      <h1 className="mb-2 text-3xl font-bold">Privacy Policy</h1>
      <p className="mb-10 text-sm text-muted">Effective date: December 24, 2026</p>

      <div className="space-y-8">
        <section><h2 className="mb-2 text-xl font-semibold">Overview</h2><p>Badgesmith is a free README badge generator operated by Daywalker. This policy describes the information handled when you visit the site or request a badge.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Information we handle</h2><p>Boards, section layouts, and brand kits are stored in your browser&apos;s local storage. Optional aggregate badge analytics store daily counts by badge/source and success state; they do not store IP addresses, user agents, referrers, or reader identities. We do not currently require accounts for these features.</p><p className="mt-3">Our hosting and delivery providers may process technical request information such as IP address, browser or device details, timestamps, requested URLs, and error information in server, CDN, and security logs. Retention and processing are subject to those providers&apos; policies and configuration.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">External data sources</h2><p>Live badges can request data from GitHub, npm, PyPI, crates.io, Codecov, and a public HTTPS JSON URL you provide. The requested URL and parameters are sent to the selected service to produce the badge. Those services may independently log requests under their own privacy policies.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Cookies and tracking</h2><p>Badgesmith does not intentionally use advertising cookies or third-party analytics in the current version. Essential platform, CDN, or security technologies may still process requests to deliver and protect the service.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">GitHub webhooks</h2><p>If a GitHub App is configured, the service receives signed webhook payloads for cache invalidation. It uses repository identifiers from supported events and does not use webhook payloads to create user accounts.</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Your choices and contact</h2><p>You can clear locally stored boards through your browser settings. {featureEnabled("contact") ? <>For privacy questions or requests, use our <a className="text-accent underline" href="/contact">contact form</a>.</> : "For privacy questions or requests, use the contact method provided by the site operator."}</p></section>
        <section><h2 className="mb-2 text-xl font-semibold">Changes</h2><p>We may update this policy as the service changes. The effective date above will be updated when a revised version is published.</p></section>
      </div>
    </main>
  );
}
