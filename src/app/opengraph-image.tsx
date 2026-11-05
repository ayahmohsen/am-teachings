import { ImageResponse } from "next/og";
export const alt = "AM Teachings — English lessons with Aya Mohsen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#f4f7fc",
          color: "#172b43",
          padding: 80,
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#245bbd",
              color: "white",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            AM
          </span>
          <span style={{ fontSize: 28 }}>AM Teachings</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 76,
            letterSpacing: -3,
            lineHeight: 1.1,
          }}
        >
          <span>Your next chapter,</span>
          <span style={{ color: "#245bbd" }}>in English.</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#485d75",
          }}
        >
          <span>English & IELTS with Aya Mohsen</span>
          <span>amteachings.ayamohsen.com</span>
        </div>
      </div>
    ),
    size
  );
}
