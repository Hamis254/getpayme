import { ImageResponse } from "next/og";

export const alt = "PayMe POS Kenya: stock, sales and M-Pesa app for shops";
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
          background: "#345b79",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, opacity: 0.85 }}>Stock, sales and M-Pesa for Kenyan shops</div>
        <div style={{ marginTop: 16, fontSize: 96, fontWeight: 700 }}>PayMe</div>
        <div style={{ marginTop: 16, fontSize: 40 }}>Sell smarter. Track every shilling.</div>
        <div style={{ marginTop: 48, fontSize: 28, opacity: 0.8 }}>by ProtoPulse Technologies · Android</div>
      </div>
    ),
    { ...size },
  );
}
