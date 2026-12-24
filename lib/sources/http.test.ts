import { describe, expect, it } from "vitest";
import { assertPublicUrl } from "./http";

describe("assertPublicUrl", () => {
  it("allows HTTPS hostnames", () => expect(assertPublicUrl("https://example.com/data.json").hostname).toBe("example.com"));
  it("rejects local and non-HTTPS URLs", () => {
    expect(() => assertPublicUrl("http://example.com")).toThrow();
    expect(() => assertPublicUrl("https://localhost/data")).toThrow();
    expect(() => assertPublicUrl("https://192.168.1.1/data")).toThrow();
  });
});
