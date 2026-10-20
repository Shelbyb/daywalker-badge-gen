import type { Metadata } from "next";
import { BoardsView } from "@/components/boards/BoardsView";

export const metadata: Metadata = { title: "Boards", robots: { index: false, follow: true } };

export default function BoardsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-bold">Boards</h1>
      <p className="mb-6 mt-1 text-sm text-muted">Saved badge sets live in this browser. Export them as JSON to move between machines.</p>
      <BoardsView />
    </main>
  );
}
