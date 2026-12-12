import { ImageResponse } from "next/og";

export const alt = "PassGuard — Privacy-first password strength checker";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #04060b 0%, #07131a 55%, #050b16 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #34d399, #06b6d4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#04060b",
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            PG
          </div>
          <div style={{ fontSize: "30px", fontWeight: 600 }}>PassGuard</div>
        </div>

        <div
          style={{
            marginTop: "48px",
            fontSize: "66px",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>Know exactly how</span>
          <span style={{ color: "#6ee7b7" }}>strong your password is.</span>
        </div>

        <div
          style={{
            marginTop: "28px",
            fontSize: "28px",
            color: "#94a3b8",
            display: "flex",
          }}
        >
          Local scoring · 800M+ breach check · Your password never leaves the
          page
        </div>

        <div
          style={{
            marginTop: "52px",
            display: "flex",
            gap: "12px",
            fontSize: "22px",
            color: "#34d399",
          }}
        >
          <span>Privacy-first</span>
          <span style={{ color: "#334155" }}>·</span>
          <span>Open source</span>
          <span style={{ color: "#334155" }}>·</span>
          <span>MIT licensed</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
