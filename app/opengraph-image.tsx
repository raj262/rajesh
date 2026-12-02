import { ImageResponse } from "next/og";

export const alt = "Rajesh — Designer & Art Director";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f3efe6",
          color: "#161311",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>Rajesh</span>
          <span>rajeshcodes.in</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 0.92 }}>
          <span>Designing</span>
          <span style={{ fontStyle: "italic" }}>what’s next.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div style={{ width: 18, height: 18, background: "#d63a28" }} />
          <span>Designer & Art Director</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
