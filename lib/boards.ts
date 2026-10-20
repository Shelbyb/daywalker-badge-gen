"use client";

import { useMemo, useSyncExternalStore } from "react";

export interface BoardItem {
  id: string;
  /** A /b/… or /s/… path. */
  path: string;
  alt: string;
}
export interface Board {
  id: string;
  name: string;
  items: BoardItem[];
}

const KEY = "badgesmith.boards.v1";
const EVENT = "badgesmith:boards";

export const uid = () => Math.random().toString(36).slice(2, 9);

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
};

/** Only accept paths that point at our own badge endpoints. */
const SAFE_PATH = /^\/(b|s)\/[\w%.~@-]+(\/[^\s?#]*)?(\?[^\s#]*)?$/;

export function sanitize(raw: unknown): Board[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((b) => b && typeof b.name === "string" && Array.isArray(b.items))
    .map((b) => ({
      id: typeof b.id === "string" ? b.id : uid(),
      name: String(b.name).slice(0, 60),
      items: b.items
        .filter((i: BoardItem) => i && typeof i.path === "string" && SAFE_PATH.test(i.path))
        .map((i: BoardItem) => ({ id: typeof i.id === "string" ? i.id : uid(), path: i.path, alt: String(i.alt ?? "").slice(0, 120) })),
    }));
}

export function writeBoards(boards: Board[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(boards));
  } catch {
    /* storage unavailable: changes simply don't persist */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useBoards(): Board[] {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  return useMemo(() => {
    try {
      return sanitize(JSON.parse(raw));
    } catch {
      return [];
    }
  }, [raw]);
}

export function addToBoard(boardId: string | "new", item: Omit<BoardItem, "id">, current: Board[]) {
  const it = { ...item, id: uid() };
  if (boardId === "new" || !current.some((b) => b.id === boardId)) {
    writeBoards([...current, { id: uid(), name: current.length ? `Board ${current.length + 1}` : "My badges", items: [it] }]);
  } else {
    writeBoards(current.map((b) => (b.id === boardId ? { ...b, items: [...b.items, it] } : b)));
  }
}
