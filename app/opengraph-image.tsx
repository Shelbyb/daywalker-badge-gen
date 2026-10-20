import { ImageResponse } from "next/og";

export const alt = "Badgesmith: badges you forge yourself";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0e1116", color: "#e6e9ee" }}>
        <div style={{ fontSize: 96, fontWeight: 800 }}>Badgesmith</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#98a1ae" }}>Ten styles. Live data. Zero third parties.</div>
        <div style={{ display: "flex", gap: 16, marginTop: 48 }}>
          {["#6366f1", "#12b886", "#e8590c", "#d6336c"].map((c) => (
            <div key={c} style={{ width: 160, height: 40, borderRadius: 20, background: c }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
