import { assertPublicUrl, authenticatedApiGet } from "./http";
import { SourceError, type Source } from "./types";
import { connect } from "node:tls";
import { lookup } from "node:dns/promises";

const WEBSITE_METRICS = ["status", "http-status", "response-time", "ssl-expiration", "dns", "uptime", "incident", "version"] as const;
const colour = (ok: boolean) => ok ? "#2ea44f" : "#e03131";
const daysUntil = (date: Date) => Math.max(0, Math.ceil((date.getTime() - Date.now()) / 86400000));

async function certificateDays(hostname: string): Promise<number> {
  return new Promise((resolve, reject) => {
    const socket = connect({ host: hostname, port: 443, servername: hostname, rejectUnauthorized: false, timeout: 5000 }, () => {
      const cert = socket.getPeerCertificate();
      socket.end();
      if (!cert.valid_to) return reject(new Error("certificate unavailable"));
      resolve(daysUntil(new Date(cert.valid_to)));
    });
    socket.on("error", reject);
    socket.on("timeout", () => { socket.destroy(); reject(new Error("certificate timeout")); });
  });
}

export const monitoring: Record<string, Source> = {
  website: { id: "website", metrics: WEBSITE_METRICS, async fetch({ metric, args }) {
    if (!WEBSITE_METRICS.includes(metric as typeof WEBSITE_METRICS[number]) || !args[0]) throw new SourceError("use /s/website/<metric>/<https-url>");
    const target = assertPublicUrl(args[0]);
    if (metric === "dns") {
      try { const records = await lookup(target.hostname, { all: true }); return { label: "dns", value: `${records.length} record${records.length === 1 ? "" : "s"}`, color: colour(records.length > 0), icon: "globe", numeric: records.length }; }
      catch { return { label: "dns", value: "failed", color: "#e03131", icon: "globe" }; }
    }
    if (metric === "ssl-expiration") {
      try { const days = await certificateDays(target.hostname); return { label: "ssl", value: `${days}d`, color: colour(days > 14), icon: "lock", numeric: days }; }
      catch { return { label: "ssl", value: "unknown", color: "#e03131", icon: "lock" }; }
    }
    try {
      const started = performance.now();
      const response = await fetch(target, { method: "HEAD", redirect: "error", signal: AbortSignal.timeout(5000), headers: { "User-Agent": "badgesmith-website-check" } });
      const elapsed = Math.round(performance.now() - started);
      const up = response.status >= 200 && response.status < 400;
      if (metric === "http-status") return { label: "http", value: String(response.status), color: colour(up), icon: "globe", numeric: response.status };
      if (metric === "response-time") return { label: "response", value: `${elapsed}ms`, color: colour(elapsed < 1000), icon: "activity", numeric: elapsed };
      if (metric === "uptime") { const value = response.headers.get("x-uptime-percentage") ?? response.headers.get("x-uptime") ?? "unknown"; return { label: "uptime", value: value === "unknown" ? value : `${value}%`, color: colour(value === "unknown" || Number(value) >= 99), icon: "activity", numeric: Number(value) || undefined }; }
      if (metric === "incident") { const value = response.headers.get("x-incident-state") ?? "none"; return { label: "incident", value, color: colour(value === "none" || value === "resolved"), icon: "warning" }; }
      if (metric === "version") { const value = response.headers.get("x-deployment-version") ?? response.headers.get("x-version") ?? "unknown"; return { label: "version", value, color: "#6366f1", icon: "rocket" }; }
      return { label: "website", value: up ? "up" : "down", color: up ? "#2ea44f" : "#e03131", icon: "globe" };
    } catch {
      if (metric === "response-time") return { label: "response", value: "timeout", color: "#e03131", icon: "activity" };
      if (metric === "http-status") return { label: "http", value: "error", color: "#e03131", icon: "globe" };
      return { label: "website", value: "down", color: "#e03131", icon: "globe" };
    }
  } },
  checkly: { id: "checkly", metrics: ["status"], async fetch({ metric, args }) { const key = process.env.CHECKLY_API_KEY; if (!key) throw new SourceError("Checkly is not configured"); const id = args[0]; if (!id || !/^[\w-]+$/.test(id) || metric !== "status") throw new SourceError("use /s/checkly/status/<check-id>"); const d = await authenticatedApiGet(`https://api.checklyhq.com/v1/checks/${encodeURIComponent(id)}`, key) as { activated?: boolean; lastCheck?: { hasFailures?: boolean } }; const value = d.lastCheck?.hasFailures ? "failing" : d.activated === false ? "paused" : "passing"; return { label: "checkly", value, color: value === "passing" ? "#2ea44f" : "#e03131", icon: "checkly" }; } },
  betterstack: { id: "betterstack", metrics: ["status"], async fetch({ metric, args }) { const key = process.env.BETTERSTACK_API_TOKEN; if (!key) throw new SourceError("Better Stack is not configured"); const id = args[0]; if (!id || !/^[\w-]+$/.test(id) || metric !== "status") throw new SourceError("use /s/betterstack/status/<monitor-id>"); const d = await authenticatedApiGet(`https://uptime.betterstack.com/api/v2/monitors/${encodeURIComponent(id)}`, key) as { data?: { attributes?: { status?: string } } }; const value = d.data?.attributes?.status ?? "unknown"; return { label: "uptime", value, color: value === "up" ? "#2ea44f" : "#e03131", icon: "betterstack" }; } },
};
