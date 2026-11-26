// src/app/opengraph-image.tsx

import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-static";

export const alt = "Md. Ashraful Islam — Frontend Web Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#F8FAFC",
        color: "#1E293B",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        <div
          style={{
            width: "16px",
            height: "48px",
            background: "#EA0663",
            borderRadius: "8px",
          }}
        />

        <span
          style={{
            fontSize: "30px",
            fontWeight: 700,
            color: "#617187",
          }}
        >
          Frontend Web Developer
        </span>
      </div>

      <div
        style={{
          fontSize: "64px",
          fontWeight: 700,
          lineHeight: 1.2,
          marginBottom: "24px",
        }}
      >
        Md. Ashraful Islam
      </div>

      <div
        style={{
          fontSize: "28px",
          color: "#617187",
          lineHeight: 1.5,
        }}
      >
        React.js | Next.js Web Developer
      </div>
    </div>,
    size,
  );
}
