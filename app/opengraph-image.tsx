import { ImageResponse } from "next/og";

export const alt = "Deepak Nishad — MERN Stack and Full Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "68px",
        color: "#e6e8ef",
        background: "radial-gradient(ellipse at 68% 47%, #16315b 0%, #0b0d14 40%, #05060a 74%)",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 20, letterSpacing: 4 }}>D. &nbsp; DEEPAK NISHAD</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 72,
            lineHeight: 1.02,
            letterSpacing: -4,
          }}
        >
          MERN Stack &amp; Full Stack
          <br />
          Web Developer
        </div>
        <div style={{ color: "#a6afc1", fontSize: 24 }}>
          Fast, scalable and easy-to-use web apps.
        </div>
      </div>
      <div style={{ color: "#8791a5", fontSize: 16, letterSpacing: 3 }}>
        PUNJAB, INDIA · REACT · NODE.JS · MONGODB
      </div>
    </div>,
    size,
  );
}
