import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../config";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  // chuyển động chậm của các quầng sáng
  const drift = (speed: number, range: number, phase: number) =>
    Math.sin((frame / speed) + phase) * range;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.ink, overflow: "hidden" }}>
      {/* quầng sáng coral */}
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          left: 200 + drift(120, 60, 0),
          top: -300 + drift(150, 50, 1),
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.coral}33 0%, transparent 60%)`,
          filter: "blur(40px)",
        }}
      />
      {/* quầng sáng amber */}
      <div
        style={{
          position: "absolute",
          width: 1000,
          height: 1000,
          right: 100 + drift(140, 50, 2),
          bottom: -350 + drift(110, 60, 3),
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.amber}26 0%, transparent 60%)`,
          filter: "blur(40px)",
        }}
      />
      {/* quầng sáng xanh nhẹ */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          left: "40%",
          top: "30%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.mint}1A 0%, transparent 65%)`,
          filter: "blur(60px)",
        }}
      />
      {/* lưới mờ tạo chiều sâu */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${COLORS.white}08 1px, transparent 1px), linear-gradient(90deg, ${COLORS.white}08 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
