import { describe, expect, it, vi, afterEach } from "vitest";
import { monitoring } from "./monitoring";

afterEach(() => vi.restoreAllMocks());

describe("website operations source", () => {
  it("reports status, HTTP code, and operational headers", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 204, headers: { "x-uptime-percentage": "99.99", "x-incident-state": "none", "x-deployment-version": "v1.2.3" } })));
    const ctx = { args: ["https://example.com"], query: new URLSearchParams() };
    await expect(monitoring.website.fetch({ ...ctx, metric: "status" })).resolves.toMatchObject({ value: "up" });
    await expect(monitoring.website.fetch({ ...ctx, metric: "http-status" })).resolves.toMatchObject({ value: "204", numeric: 204 });
    await expect(monitoring.website.fetch({ ...ctx, metric: "uptime" })).resolves.toMatchObject({ value: "99.99%" });
    await expect(monitoring.website.fetch({ ...ctx, metric: "incident" })).resolves.toMatchObject({ value: "none" });
    await expect(monitoring.website.fetch({ ...ctx, metric: "version" })).resolves.toMatchObject({ value: "v1.2.3" });
  });

  it("fails closed for non-HTTPS and reports DNS failures", async () => {
    await expect(monitoring.website.fetch({ metric: "status", args: ["http://example.com"], query: new URLSearchParams() })).rejects.toThrow(/url not allowed/);
    await expect(monitoring.website.fetch({ metric: "dns", args: ["https://does-not-exist.invalid"], query: new URLSearchParams() })).resolves.toMatchObject({ value: "failed" });
  });
});
