import { describe, expect, it } from "vitest";
import { BADGE_PACK_PRESETS, presetBoard } from "./presets";

describe("badge pack presets", () => {
  it("replaces pack placeholders with repository values", () => {
    const board = presetBoard(BADGE_PACK_PRESETS[0], { repo: "acme/widget" });
    expect(board.items.length).toBeGreaterThan(2);
    expect(board.items[0].path).toContain("acme/widget");
    expect(board.items.every((item) => item.id && item.path.startsWith("/"))).toBe(true);
  });
});
