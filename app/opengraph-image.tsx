import { ImageResponse } from "next/og";

export const alt = "Saquib Jamil | Operations & Trust and Safety";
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
          background: "#fdf8f3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#16171a", marginBottom: 28 }}>
          Saquib Jamil
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, color: "#16171a", lineHeight: 1.08, maxWidth: 960 }}>
          I run trust and safety programmes and build the systems behind them.
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#55575d", marginTop: 36 }}>
          Project Coordinator, Centre for Social Research, New Delhi
        </div>
        <div style={{ display: "flex", marginTop: 44, height: 5, width: 220, background: "#f5c518", borderRadius: 999 }} />
      </div>
    ),
    { ...size }
  );
}
