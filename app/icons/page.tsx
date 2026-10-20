import type { Metadata } from "next";
import { IconsExplorer } from "@/components/editor/IconsExplorer";

export const metadata: Metadata = {
  title: "Icon browser",
  description: "Browse Font Awesome and brand icons you can add to any badge.",
  robots: { index: false, follow: true },
};

export default function IconsPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col px-4 py-10" style={{ minHeight: "80vh" }}>
      <h1 className="text-2xl font-bold">Icon browser</h1>
      <p className="mb-5 mt-1 text-sm text-muted">Click an icon to copy its name, then use it as <code className="font-mono">i=&lt;name&gt;</code> on any badge, or open it in the editor.</p>
      <IconsExplorer />
    </main>
  );
}
