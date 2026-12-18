import { ImageResponse } from "next/og";

export const alt = "Saquib Jamil | Trust & Safety Policy, Advocacy and Communications";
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
          background: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#16171a", marginBottom: 28 }}>
          Saquib Jamil
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, color: "#16171a", lineHeight: 1.08, maxWidth: 960 }}>
          Trust and safety policy, advocacy and communications.
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#55575d", marginTop: 36 }}>
          Project Coordinator, Centre for Social Research, New Delhi
        </div>
        <div style={{ display: "flex", marginTop: 44, height: 5, width: 220, background: "#f5c518" }} />
      </div>
    ),
    { ...size }
  );
}
