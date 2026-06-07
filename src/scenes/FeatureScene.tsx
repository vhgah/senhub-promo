import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../config";
import { DISPLAY, BODY } from "../fonts";
import { useSceneFade, useEntrance } from "../components/anim";
import { MediaPlaceholder } from "../components/MediaPlaceholder";

export const FeatureScene: React.FC<{
  index: string;
  title: string;
  desc: string;
  image: string;
  accent: string;
  durationInFrames: number;
}> = ({ index, title, desc, image, accent, durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  const idx = useEntrance(0);
  const ttl = useEntrance(8);
  const dsc = useEntrance(16);
  const media = useEntrance(10);

  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        flexDirection: "row",
        alignItems: "center",
        padding: "0 130px",
        gap: 90,
      }}
    >
      {/* Cột trái: chữ */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            ...idx,
            fontFamily: DISPLAY,
            fontSize: 30,
            fontWeight: 800,
            color: accent,
            letterSpacing: 2,
            marginBottom: 24,
          }}
        >
          / {index}
        </div>
        <div
          style={{
            ...ttl,
            fontFamily: DISPLAY,
            fontSize: 78,
            fontWeight: 700,
            color: COLORS.white,
            lineHeight: 1.05,
            letterSpacing: -2,
            marginBottom: 28,
          }}
        >
          {title}
        </div>
        <div
          style={{
            ...dsc,
            fontFamily: BODY,
            fontSize: 30,
            fontWeight: 400,
            color: COLORS.muted,
            lineHeight: 1.45,
            maxWidth: 560,
          }}
        >
          {desc}
        </div>
      </div>

      {/* Cột phải: ảnh / placeholder */}
      <div
        style={{
          ...media,
          flex: 1,
          aspectRatio: "16 / 9",
          maxWidth: 760,
        }}
      >
        <MediaPlaceholder src={image} accent={accent} label={title} />
      </div>
    </AbsoluteFill>
  );
};
