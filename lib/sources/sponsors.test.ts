import { describe, expect, it } from "vitest";
import { sponsors } from "./sponsors";

describe("GitHub Sponsors source", () => {
  it("exposes the sponsors metric", () => expect(sponsors.metrics).toEqual(["sponsors"]));
});
