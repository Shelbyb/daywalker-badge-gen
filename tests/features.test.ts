import { describe, expect, it } from "vitest";
import { parseFeatures } from "@/lib/features";

describe("parseFeatures", () => {
  it("treats a blank value as no enabled features", () => {
    expect(parseFeatures(undefined)).toEqual(new Set());
    expect(parseFeatures("  ")).toEqual(new Set());
  });

  it("supports a single feature", () => {
    expect(parseFeatures("legal")).toEqual(new Set(["legal"]));
  });

  it("supports comma-separated features with whitespace and empty entries", () => {
    expect(parseFeatures(" legal, privacy, ,CONTACT ")).toEqual(
      new Set(["legal", "privacy", "contact"]),
    );
  });
});
