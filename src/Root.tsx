import React from "react";
import { Composition } from "remotion";
import { SenHubPromo, TOTAL_DURATION } from "./SenHubPromo";
import { FPS, VIDEO } from "./config";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SenHubPromo"
      component={SenHubPromo}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};
