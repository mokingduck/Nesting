import { ImageResponse } from "next/og";

export const alt = "Nesting: websites and apps built for the way your team actually works";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const sq = (s: number, bg: string, r: number, kids?: React.ReactNode) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: s, height: s, background: bg, borderRadius: r, border: "2px solid rgba(255,255,255,.35)" }}>{kids}</div>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 90px", background: "linear-gradient(135deg,#1a0a0c 0%,#3b0d12 55%,#7a1a1a 100%)", color: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 650 }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700, marginBottom: 28, color: "#ff8c82" }}>nesting</div>
          <div style={{ display: "flex", fontSize: 70, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Built for the way your team actually works.</div>
        </div>
        {sq(380, "rgba(255,255,255,.08)", 96, sq(290, "rgba(255,255,255,.12)", 72, sq(196, "rgba(255,255,255,.2)", 52, sq(100, "#ff5a4d", 30))))}
      </div>
    ),
    size,
  );
}
