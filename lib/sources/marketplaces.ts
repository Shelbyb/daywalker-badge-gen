import { cachedApi } from "./http";
import { compact } from "./format";
import { SourceError, type Source } from "./types";

const vscode: Source = {
  id: "vscode",
  metrics: ["installs", "rating", "version"],
  async fetch({ metric, args }) {
    const [publisher, extension] = args;
    if (!publisher || !extension || !/^[\w.-]+$/.test(publisher) || !/^[\w.-]+$/.test(extension)) throw new SourceError("use /s/vscode/<metric>/<publisher>/<extension>");
    const data = (await cachedApi(`https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery?publisher=${encodeURIComponent(publisher)}&extension=${encodeURIComponent(extension)}`)) as { results?: { extensions?: { statistics?: { statisticName: string; value: number }[]; versions?: { version: string }[] }[] }[] };
    const item = data.results?.[0]?.extensions?.[0];
    if (!item) throw new SourceError("extension not found");
    const stat = (name: string) => item.statistics?.find((entry) => entry.statisticName === name)?.value ?? 0;
    if (metric === "installs") return { label: "installs", value: compact(stat("install")), numeric: stat("install"), color: "#007acc", icon: "visualstudiocode" };
    if (metric === "rating") return { label: "rating", value: stat("averagerating").toFixed(1), numeric: stat("averagerating"), color: "#007acc", icon: "visualstudiocode" };
    if (metric === "version") return { label: "version", value: item.versions?.[0]?.version ?? "unknown", color: "#007acc", icon: "visualstudiocode" };
    throw new SourceError(`unknown metric: ${metric}`);
  },
};

const firefox: Source = {
  id: "firefox",
  metrics: ["users", "rating", "version"],
  async fetch({ metric, args }) {
    const addon = args[0];
    if (!addon || !/^[\w-]+$/.test(addon)) throw new SourceError("use /s/firefox/<metric>/<addon>");
    const data = (await cachedApi(`https://addons.mozilla.org/api/v5/addons/addon/${encodeURIComponent(addon)}/`)) as { weekly_downloads?: number; ratings?: { average?: number }; current_version?: { version?: string } };
    if (metric === "users") return { label: "weekly users", value: compact(data.weekly_downloads ?? 0), numeric: data.weekly_downloads ?? 0, color: "#ff7139", icon: "firefoxbrowser" };
    if (metric === "rating") return { label: "rating", value: (data.ratings?.average ?? 0).toFixed(1), numeric: data.ratings?.average ?? 0, color: "#ff7139", icon: "firefoxbrowser" };
    if (metric === "version") return { label: "version", value: data.current_version?.version ?? "unknown", color: "#ff7139", icon: "firefoxbrowser" };
    throw new SourceError(`unknown metric: ${metric}`);
  },
};

export const marketplaces: Record<string, Source> = { vscode, firefox };
