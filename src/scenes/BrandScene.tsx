import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Img, staticFile } from "remotion";
import { COLORS, BRAND } from "../config";
import { DISPLAY, BODY } from "../fonts";
import { useSceneFade, useEntrance } from "../components/anim";

export const BrandScene: React.FC = () => {
  const fade = useSceneFade(BRAND.durationInFrames);
  const frame = useCurrentFrame();
  const logo = useEntrance(0);
  const name = useEntrance(10);
  const tag = useEntrance(28);

  // gạch chân gradient quét từ trái sang
  const underline = interpolate(frame, [24, 48], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 48,
      }}
    >
      <Img
        src={staticFile("assets/logo.png")}
        style={{
          ...logo,
          width: 140,
          height: 140,
          borderRadius: 32,
          objectFit: "contain",
          flexShrink: 0,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ position: "relative" }}>
          <div
            style={{
              ...name,
              fontFamily: DISPLAY,
              color: COLORS.white,
              fontSize: 140,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 1,
            }}
          >
            {BRAND.name}
          </div>
          <div
            style={{
              position: "absolute",
              bottom: -6,
              left: 0,
              height: 8,
              borderRadius: 8,
              width: `${underline}%`,
              background: `linear-gradient(90deg, ${COLORS.coral}, ${COLORS.amber})`,
            }}
          />
        </div>
        <div
          style={{
            ...tag,
            fontFamily: BODY,
            color: COLORS.muted,
            fontSize: 30,
            fontWeight: 500,
            marginTop: 28,
            letterSpacing: 1,
          }}
        >
          {BRAND.tagline}
        </div>
      </div>
    </AbsoluteFill>
  );
};
