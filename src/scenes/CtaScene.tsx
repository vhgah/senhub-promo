import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, CTA, BRAND } from "../config";
import { DISPLAY, BODY } from "../fonts";
import { useSceneFade, useEntrance } from "../components/anim";

export const CtaScene: React.FC = () => {
  const fade = useSceneFade(CTA.durationInFrames);
  const brand = useEntrance(0);
  const head = useEntrance(8);
  const pill = useEntrance(20);

  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div
        style={{
          ...brand,
          fontFamily: DISPLAY,
          fontSize: 64,
          fontWeight: 800,
          color: COLORS.white,
          letterSpacing: -1,
          marginBottom: 30,
        }}
      >
        {BRAND.name}
      </div>
      <div
        style={{
          ...head,
          fontFamily: DISPLAY,
          fontSize: 110,
          fontWeight: 700,
          lineHeight: 1.04,
          letterSpacing: -3,
        }}
      >
        <span
          style={{
            background: `linear-gradient(100deg, ${COLORS.mint}, ${COLORS.amber})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {CTA.headline}
        </span>
        <div
          style={{ color: COLORS.white, fontSize: 52, fontWeight: 600, marginTop: 8 }}
        >
          {CTA.sub}
        </div>
      </div>
      <div
        style={{
          ...pill,
          marginTop: 56,
          fontFamily: BODY,
          fontSize: 30,
          fontWeight: 600,
          color: COLORS.white,
          padding: "20px 44px",
          borderRadius: 999,
          border: `2px solid ${COLORS.mint}66`,
          background: `${COLORS.mint}14`,
        }}
      >
        {CTA.url}
      </div>
    </AbsoluteFill>
  );
};
