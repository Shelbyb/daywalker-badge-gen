import { assertPublicUrl, authenticatedApiGet } from "./http";
import { SourceError, type Source } from "./types";

export const monitoring: Record<string, Source> = {
  website: { id: "website", metrics: ["status"], async fetch({ metric, args }) {
    if (metric !== "status" || !args[0]) throw new SourceError("use /s/website/status/<https-url>");
    const target = assertPublicUrl(args[0]);
    try {
      const response = await fetch(target, { method: "HEAD", redirect: "error", signal: AbortSignal.timeout(5000), headers: { "User-Agent": "badgesmith-website-check" } });
      const up = response.status >= 200 && response.status < 400;
      return { label: "website", value: up ? "up" : "down", color: up ? "#2ea44f" : "#e03131", icon: "globe" };
    } catch {
      return { label: "website", value: "down", color: "#e03131", icon: "globe" };
    }
  } },
  checkly: { id: "checkly", metrics: ["status"], async fetch({ metric, args }) { const key = process.env.CHECKLY_API_KEY; if (!key) throw new SourceError("Checkly is not configured"); const id = args[0]; if (!id || !/^[\w-]+$/.test(id) || metric !== "status") throw new SourceError("use /s/checkly/status/<check-id>"); const d = await authenticatedApiGet(`https://api.checklyhq.com/v1/checks/${encodeURIComponent(id)}`, key) as { activated?: boolean; lastCheck?: { hasFailures?: boolean } }; const value = d.lastCheck?.hasFailures ? "failing" : d.activated === false ? "paused" : "passing"; return { label: "checkly", value, color: value === "passing" ? "#2ea44f" : "#e03131", icon: "checkly" }; } },
  betterstack: { id: "betterstack", metrics: ["status"], async fetch({ metric, args }) { const key = process.env.BETTERSTACK_API_TOKEN; if (!key) throw new SourceError("Better Stack is not configured"); const id = args[0]; if (!id || !/^[\w-]+$/.test(id) || metric !== "status") throw new SourceError("use /s/betterstack/status/<monitor-id>"); const d = await authenticatedApiGet(`https://uptime.betterstack.com/api/v2/monitors/${encodeURIComponent(id)}`, key) as { data?: { attributes?: { status?: string } } }; const value = d.data?.attributes?.status ?? "unknown"; return { label: "uptime", value, color: value === "up" ? "#2ea44f" : "#e03131", icon: "betterstack" }; } },
};
