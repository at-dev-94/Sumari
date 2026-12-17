import { ImageResponse } from "next/og";

export const alt = "Mary Grag Events & Hospitality";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#24372F",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#B59A70",
            fontSize: 22,
            letterSpacing: 4,
          }}
        >
          EVENTS & HOSPITALITY
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#FAF8F3",
              fontSize: 92,
              fontFamily: "Georgia",
              lineHeight: 0.95,
            }}
          >
            Mary Grag
          </div>
          <div
            style={{
              display: "flex",
              color: "#E9E2D8",
              fontSize: 32,
              marginTop: 28,
            }}
          >
            Thoughtfully Planned. Beautifully Executed.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
