import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/health", () => {
  it("returns the health check response format", async () => {
    const response = GET();
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/health+json");
    expect(body.status).toBe("pass");
    expect(body.links.self).toBe("/api/health");
  });
});
