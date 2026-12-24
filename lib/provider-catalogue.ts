/** Client-safe provider metadata used by the editor and documentation UI. */
export type ProviderCategory = "core" | "public" | "optional" | "custom";

export type ProviderDefinition = {
  id: string;
  label: string;
  category: ProviderCategory;
  metrics: string[];
  argsLabel: string;
  placeholder: string;
  credentials?: string;
};

export const PROVIDERS: ProviderDefinition[] = [
  { id: "github", label: "GitHub", category: "core", metrics: ["stars", "forks", "issues", "license", "language", "last-commit", "release", "actions"], argsLabel: "Owner/repository (Actions accepts owner/repository/workflow.yml)", placeholder: "vercel/next.js" },
  { id: "npm", label: "npm", category: "core", metrics: ["version", "downloads", "license", "types"], argsLabel: "Package", placeholder: "react" },
  { id: "pypi", label: "PyPI", category: "core", metrics: ["version", "license", "python", "downloads"], argsLabel: "Package", placeholder: "requests" },
  { id: "crates", label: "crates.io", category: "core", metrics: ["version", "downloads", "recent", "license"], argsLabel: "Crate", placeholder: "serde" },
  { id: "codecov", label: "Codecov", category: "core", metrics: ["coverage"], argsLabel: "Owner/repository", placeholder: "codecov/codecov-action" },
  { id: "website", label: "Website & operations", category: "public", metrics: ["status", "http-status", "response-time", "ssl-expiration", "dns", "uptime", "incident", "version"], argsLabel: "HTTPS website URL", placeholder: "https://example.com" },
  { id: "gitlab", label: "GitLab", category: "public", metrics: ["stars", "forks", "issues"], argsLabel: "Namespace/project", placeholder: "gitlab-org/gitlab" },
  { id: "docker", label: "Docker Hub", category: "public", metrics: ["pulls", "updated", "stars", "tags"], argsLabel: "Namespace/image", placeholder: "library/node" },
  { id: "vscode", label: "VS Code Marketplace", category: "public", metrics: ["installs", "rating", "version"], argsLabel: "Publisher/extension", placeholder: "ms-vscode.vscode-typescript-next" },
  { id: "openvsx", label: "Open VSX", category: "public", metrics: ["downloads"], argsLabel: "Publisher/extension", placeholder: "redhat.java" },
  { id: "rubygems", label: "RubyGems", category: "public", metrics: ["version", "downloads"], argsLabel: "Gem name", placeholder: "rails" },
  { id: "nuget", label: "NuGet", category: "public", metrics: ["version", "downloads"], argsLabel: "Package ID", placeholder: "Newtonsoft.Json" },
  { id: "maven", label: "Maven Central", category: "public", metrics: ["version"], argsLabel: "Group/artifact", placeholder: "org.slf4j/slf4j-api" },
  { id: "packagist", label: "Packagist", category: "public", metrics: ["downloads"], argsLabel: "Vendor/package", placeholder: "symfony/console" },
  { id: "homebrew", label: "Homebrew", category: "public", metrics: ["version", "installs"], argsLabel: "Formula", placeholder: "wget" },
  { id: "conda", label: "Conda", category: "public", metrics: ["version"], argsLabel: "Package", placeholder: "numpy" },
  { id: "osv", label: "OSV.dev", category: "public", metrics: ["vulnerabilities"], argsLabel: "Ecosystem/package/version", placeholder: "npm/lodash/4.17.21" },
  { id: "scorecard", label: "OpenSSF Scorecard", category: "public", metrics: ["score"], argsLabel: "Owner/repository", placeholder: "ossf/scorecard" },
  { id: "deps", label: "deps.dev", category: "public", metrics: ["advisories"], argsLabel: "System/package/version", placeholder: "npm/lodash/4.17.21" },
  { id: "sponsors", label: "GitHub Sponsors", category: "optional", metrics: ["sponsors"], argsLabel: "GitHub username", placeholder: "octocat", credentials: "Requires the configured GitHub App or token." },
  { id: "checkly", label: "Checkly", category: "optional", metrics: ["status"], argsLabel: "Check ID", placeholder: "check-id", credentials: "Requires CHECKLY_API_KEY." },
  { id: "betterstack", label: "Better Stack", category: "optional", metrics: ["status"], argsLabel: "Monitor ID", placeholder: "monitor-id", credentials: "Requires BETTERSTACK_API_TOKEN." },
  { id: "uptimerobot", label: "UptimeRobot", category: "optional", metrics: ["status"], argsLabel: "Monitor ID", placeholder: "monitor-id", credentials: "Requires UPTIMEROBOT_API_KEY." },
  { id: "pingdom", label: "Pingdom", category: "optional", metrics: ["status"], argsLabel: "Check ID", placeholder: "check-id", credentials: "Requires PINGDOM_API_TOKEN." },
  { id: "sonarqube", label: "SonarQube", category: "optional", metrics: ["quality"], argsLabel: "Project key", placeholder: "project-key", credentials: "Requires SONAR_TOKEN." },
  { id: "semgrep", label: "Semgrep", category: "optional", metrics: ["status"], argsLabel: "Deployment", placeholder: "deployment-id", credentials: "Requires SEMGREP_API_TOKEN." },
  { id: "snyk", label: "Snyk", category: "optional", metrics: ["issues"], argsLabel: "Organization ID", placeholder: "organization-id", credentials: "Requires SNYK_API_TOKEN." },
  { id: "opencollective", label: "Open Collective", category: "optional", metrics: ["backers", "balance"], argsLabel: "Collective slug", placeholder: "webpack", credentials: "Optional OPENCOLLECTIVE_API_KEY for private data." },
  { id: "patreon", label: "Patreon", category: "optional", metrics: ["patrons"], argsLabel: "Campaign ID", placeholder: "campaign-id", credentials: "Requires PATREON_API_TOKEN." },
  { id: "jetbrains", label: "JetBrains Marketplace", category: "optional", metrics: ["downloads"], argsLabel: "Plugin ID", placeholder: "plugin-id", credentials: "Uses the configured JetBrains API access." },
];

export const PROVIDER_MAP = Object.fromEntries(PROVIDERS.map((provider) => [provider.id, provider])) as Record<string, ProviderDefinition>;
