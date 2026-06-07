import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Background } from "./components/Background";
import { HookScene } from "./scenes/HookScene";
import { BrandScene } from "./scenes/BrandScene";
import { FeatureScene } from "./scenes/FeatureScene";
import { CtaScene } from "./scenes/CtaScene";
import { HOOK, BRAND, FEATURES, CTA } from "./config";

export const SenHubPromo: React.FC = () => {
  let cursor = 0;
  const at = (d: number) => {
    const start = cursor;
    cursor += d;
    return start;
  };

  const hookStart = at(HOOK.durationInFrames);
  const brandStart = at(BRAND.durationInFrames);
  const featureStarts = FEATURES.map((f) => at(f.durationInFrames));
  const ctaStart = at(CTA.durationInFrames);

  return (
    <AbsoluteFill>
      <Background />

      <Sequence from={hookStart} durationInFrames={HOOK.durationInFrames}>
        <HookScene />
      </Sequence>

      <Sequence from={brandStart} durationInFrames={BRAND.durationInFrames}>
        <BrandScene />
      </Sequence>

      {FEATURES.map((f, i) => (
        <Sequence
          key={f.index}
          from={featureStarts[i]}
          durationInFrames={f.durationInFrames}
        >
          <FeatureScene {...f} />
        </Sequence>
      ))}

      <Sequence from={ctaStart} durationInFrames={CTA.durationInFrames}>
        <CtaScene />
      </Sequence>
    </AbsoluteFill>
  );
};

export const TOTAL_DURATION =
  HOOK.durationInFrames +
  BRAND.durationInFrames +
  FEATURES.reduce((s, f) => s + f.durationInFrames, 0) +
  CTA.durationInFrames;
