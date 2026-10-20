import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Badgesmith: free README badge generator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHIPS: [string, string, string][] = [
  ["build", "passing", "#2ea44f"],
  ["coverage", "94%", "#7048e8"],
  ["npm", "v2.4.0", "#cb3837"],
  ["uptime", "99.98%", "#0ea5e9"],
];

export default async function OgImage() {
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand/logo-512.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 80, background: "linear-gradient(135deg,#0e1116,#1a1f2e)", color: "#e6e9ee" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -2 }}>Badgesmith</div>
          <div style={{ fontSize: 38, marginTop: 12, color: "#98a1ae", maxWidth: 640 }}>Forge README badges in seconds. Ten styles, live data, free.</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 44 }}>
            {CHIPS.map(([l, v, c]) => (
              <div key={l} style={{ display: "flex", fontSize: 26, fontWeight: 700, borderRadius: 10, overflow: "hidden" }}>
                <div style={{ background: "#30363d", padding: "10px 18px" }}>{l}</div>
                <div style={{ background: c, padding: "10px 18px", color: "#fff" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <img src={logo} alt="" width={380} height={380} />
      </div>
    ),
    size,
  );
}
