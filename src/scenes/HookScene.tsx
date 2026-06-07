import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, HOOK } from "../config";
import { DISPLAY, BODY } from "../fonts";
import { useSceneFade, useEntrance } from "../components/anim";

export const HookScene: React.FC = () => {
  const fade = useSceneFade(HOOK.durationInFrames);
  const kicker = useEntrance(0);
  const l1 = useEntrance(6);
  const l2 = useEntrance(12);
  const hl = useEntrance(20);

  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 80,
      }}
    >
      <div
        style={{
          ...kicker,
          fontFamily: BODY,
          color: COLORS.coral,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 6,
          marginBottom: 40,
        }}
      >
        {HOOK.kicker}
      </div>
      <div
        style={{
          fontFamily: DISPLAY,
          color: COLORS.white,
          fontSize: 96,
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: -2,
        }}
      >
        <div style={l1}>{HOOK.line1}</div>
        <div style={l2}>{HOOK.line2}</div>
        <div
          style={{
            ...hl,
            background: `linear-gradient(100deg, ${COLORS.coral}, ${COLORS.amber})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {HOOK.highlight}
        </div>
      </div>
    </AbsoluteFill>
  );
};
