import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, BRAND } from "../config";
import { DISPLAY, BODY } from "../fonts";
import { useSceneFade, useEntrance } from "../components/anim";

export const BrandScene: React.FC = () => {
  const fade = useSceneFade(BRAND.durationInFrames);
  const frame = useCurrentFrame();
  const name = useEntrance(0);
  const tag = useEntrance(18);

  // gạch chân gradient quét từ trái sang
  const underline = interpolate(frame, [14, 38], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div style={{ position: "relative" }}>
        <div
          style={{
            ...name,
            fontFamily: DISPLAY,
            color: COLORS.white,
            fontSize: 180,
            fontWeight: 800,
            letterSpacing: -4,
          }}
        >
          {BRAND.name}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 0,
            height: 10,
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
          fontSize: 34,
          fontWeight: 500,
          marginTop: 36,
          letterSpacing: 1,
        }}
      >
        {BRAND.tagline}
      </div>
    </AbsoluteFill>
  );
};
