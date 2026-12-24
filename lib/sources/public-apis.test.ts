import { describe, expect, it } from "vitest";
import { publicApis } from "./public-apis";

describe("public API sources", () => {
  it("exposes the five additional public providers", () => {
    expect(Object.keys(publicApis)).toEqual(expect.arrayContaining(["deps", "gitlab", "terraform", "homebrew", "conda"]));
  });
  it("defines metrics for each provider", () => {
    for (const source of Object.values(publicApis)) expect(source.metrics.length).toBeGreaterThan(0);
  });
});
