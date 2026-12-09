import { ImageResponse } from "next/og";
import { og } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function ogImage(page: keyof typeof og) {
  const copy = og[page];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "#FAF7F2", color: "#14161F", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="24 4.7 110 110">
            <polygon points="79.00,4.70 89.52,34.29 117.89,20.81 104.41,49.18 134.00,59.70 104.41,70.22 117.89,98.59 89.52,85.11 79.00,114.70 68.48,85.11 40.11,98.59 53.59,70.22 24.00,59.70 53.59,49.18 40.11,20.81 68.48,34.29" fill="#F2542D" />
            <path d="M79.0,31.1 Q87.008,51.692 107.6,59.7 Q87.008,67.708 79.0,88.3 Q70.992,67.708 50.4,59.7 Q70.992,51.692 79.0,31.1 Z" fill="#FFC53D" />
          </svg>
          <span style={{ fontSize: 20, letterSpacing: 4, color: "#1F2A8A", fontWeight: 700 }}>{copy.kicker}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.02, letterSpacing: -2, fontWeight: 800, color: "#1F2A8A" }}>
            <span>{copy.headline}</span>
          </div>
          <span style={{ fontSize: 26, color: "#555A6B" }}>{copy.support}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
