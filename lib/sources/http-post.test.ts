import { describe, expect, it, vi } from "vitest";
import { authenticatedApiPost } from "./http";

describe("authenticatedApiPost", () => {
  it("rejects non-HTTPS endpoints before sending credentials", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    await expect(authenticatedApiPost("http://example.com", {}, "secret")).rejects.toThrow("upstream url not allowed");
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});
