import { afterEach, describe, expect, it } from "vitest";
import { optionalProviders } from "./optional-providers";

const envKeys = ["UPTIMEROBOT_API_KEY", "PINGDOM_API_TOKEN", "SONAR_TOKEN", "SEMGREP_API_TOKEN", "SNYK_API_TOKEN", "PATREON_API_TOKEN"];
describe("optional provider configuration", () => {
  afterEach(() => { for (const key of envKeys) delete process.env[key]; });
  it("fails closed when provider credentials are missing", async () => {
    const cases: [string, string, string[]][] = [["uptimerobot", "status", ["1"]], ["pingdom", "status", ["1"]], ["sonarqube", "quality", ["project"]], ["semgrep", "status", ["deployment"]], ["snyk", "issues", ["org"]], ["patreon", "patrons", ["campaign"]]];
    for (const [provider, metric, args] of cases) await expect(optionalProviders[provider].fetch({ metric, args, query: new URLSearchParams() })).rejects.toThrow(/not configured/);
  });
});
