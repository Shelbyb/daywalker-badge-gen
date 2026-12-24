import { describe, expect, it } from "vitest";
import { allowRequest } from "./rate-limit";

describe("allowRequest", () => {
  it("allows up to the configured limit", () => {
    expect(allowRequest("test-limit", 2, 60_000)).toBe(true);
    expect(allowRequest("test-limit", 2, 60_000)).toBe(true);
    expect(allowRequest("test-limit", 2, 60_000)).toBe(false);
  });
});
