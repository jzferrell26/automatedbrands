import { ImageResponse } from "next/og";
import { og } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function ogImage(page: keyof typeof og) {
  const copy = og[page];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "linear-gradient(125deg, #090c10, #102332)", color: "#f5f7fa", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="53" height="47" viewBox="0 0 100 88">
            <path d="M44 7h18l31 72H72L44 7Z" fill="#c4cdd8" />
            <path d="M7 79 44 7h18L28 79H7Z" fill="#78d8ff" />
            <path d="M42 59h22l9 20H32l10-20Z" fill="#c4cdd8" />
          </svg>
          <span style={{ fontSize: 21, letterSpacing: 5 }}>{copy.kicker}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 72, lineHeight: 1.05, letterSpacing: -3, fontWeight: 700 }}>
            <span>{copy.headline}</span>
          </div>
          <span style={{ fontSize: 28, color: "#a8d2e7", letterSpacing: -0.5 }}>{copy.support}</span>
        </div>
        <div style={{ display: "flex", paddingTop: 24, borderTop: "1px solid #354857", fontSize: 16, letterSpacing: 1.5, color: "#bfccd7" }}>
          <span>{copy.footer}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
