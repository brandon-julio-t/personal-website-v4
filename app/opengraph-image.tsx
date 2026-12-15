import { ImageResponse } from "next/og";

export const alt = "Brandon Julio Thenaro, Tech Lead and Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(135deg, #0b1020 0%, #1e1b4b 100%)",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 72, fontWeight: 700 }}>Brandon Julio Thenaro</div>
      <div style={{ fontSize: 36, marginTop: 24, color: "#c7d2fe" }}>
        Tech Lead · Full-stack Software Engineer
      </div>
      <div style={{ fontSize: 28, marginTop: 40, color: "#a5b4fc" }}>
        AI ordering and ERP for 48K+ orders · 90+ open-source contributions
      </div>
      <div style={{ fontSize: 24, marginTop: 48, color: "#818cf8" }}>
        brandonjuliothenaro.my.id
      </div>
    </div>,
    size,
  );
}
