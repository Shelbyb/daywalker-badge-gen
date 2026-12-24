import { describe, expect, it } from "vitest";
import { allowRequest, clientKey } from "./rate-limit";

describe("allowRequest", () => {
  it("allows up to the configured limit", () => {
    expect(allowRequest("test-limit", 2, 60_000)).toBe(true);
    expect(allowRequest("test-limit", 2, 60_000)).toBe(true);
    expect(allowRequest("test-limit", 2, 60_000)).toBe(false);
  });
});

describe("clientKey", () => {
  it("does not trust forwarded identity headers by default", () => {
    const previous = process.env.TRUSTED_PROXY_HEADERS;
    delete process.env.TRUSTED_PROXY_HEADERS;
    expect(clientKey(new Request("https://example.test", { headers: { "x-forwarded-for": "198.51.100.10" } }), "test")).toBe("test:unknown");
    if (previous === undefined) delete process.env.TRUSTED_PROXY_HEADERS;
    else process.env.TRUSTED_PROXY_HEADERS = previous;
  });

  it("uses the Cloudflare address only when explicitly trusted", () => {
    const previous = process.env.TRUSTED_PROXY_HEADERS;
    process.env.TRUSTED_PROXY_HEADERS = "true";
    expect(clientKey(new Request("https://example.test", { headers: { "cf-connecting-ip": "198.51.100.10" } }), "test")).toBe("test:198.51.100.10");
    if (previous === undefined) delete process.env.TRUSTED_PROXY_HEADERS;
    else process.env.TRUSTED_PROXY_HEADERS = previous;
  });
});
