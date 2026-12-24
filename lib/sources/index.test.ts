import { describe, expect, it } from "vitest";
import { SOURCES } from "./index";

describe("source registry", () => {
  it("registers every public provider", () => {
    expect(Object.keys(SOURCES)).toEqual(expect.arrayContaining([
      "github", "npm", "pypi", "crates", "codecov", "docker", "vscode", "firefox", "rubygems", "nuget",
      "scorecard", "osv", "deps", "gitlab", "maven", "packagist", "terraform", "openvsx", "homebrew", "conda", "sponsors", "website", "checkly", "betterstack", "uptimerobot", "pingdom", "sonarqube", "semgrep", "snyk", "opencollective", "patreon", "jetbrains",
    ]));
  });

  it("exposes non-empty, unique metric names", () => {
    for (const source of Object.values(SOURCES)) {
      expect(source.metrics.length, source.id).toBeGreaterThan(0);
      expect(new Set(source.metrics).size, source.id).toBe(source.metrics.length);
    }
  });
});
