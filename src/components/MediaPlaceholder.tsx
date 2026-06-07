import React from "react";
import { Img, staticFile } from "remotion";
import { COLORS } from "../config";
import { BODY } from "../fonts";

export const MediaPlaceholder: React.FC<{
  src: string;
  accent: string;
  label?: string;
}> = ({ src, accent, label }) => {
  const frame = {
    borderRadius: 24,
    width: "100%",
    height: "100%",
    objectFit: "contain" as const,
    boxShadow: `0 40px 80px -20px rgba(0,0,0,0.6), 0 0 0 1px ${accent}40`,
  };

  if (src && src.trim() !== "") {
    return <Img src={staticFile(src)} style={frame} />;
  }

  // Placeholder: hiện khi chưa có ảnh
  return (
    <div
      style={{
        ...frame,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        background: `linear-gradient(135deg, ${COLORS.inkSoft} 0%, ${COLORS.ink} 100%)`,
        border: `2px dashed ${accent}80`,
        boxShadow: `0 40px 80px -20px rgba(0,0,0,0.6)`,
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 16,
          background: `${accent}22`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 30,
        }}
      >
        🖼️
      </div>
      <div
        style={{
          fontFamily: BODY,
          color: COLORS.white,
          fontSize: 24,
          fontWeight: 600,
        }}
      >
        {label ?? "Drop your screenshot here"}
      </div>
      <div style={{ fontFamily: BODY, color: COLORS.muted, fontSize: 17 }}>
        public/ folder · 1200 × 800px
      </div>
    </div>
  );
};
