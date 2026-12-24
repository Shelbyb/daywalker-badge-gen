import { describe, expect, it } from "vitest";
import { esc } from "./escape";

describe("esc", () => {
  it("escapes XML characters and removes control characters", () => {
    expect(esc(`<x a="b">&'\u0001`)).toBe("&lt;x a=&quot;b&quot;&gt;&amp;&#39;");
  });
});
