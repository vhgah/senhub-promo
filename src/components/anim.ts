import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Fade nhẹ ở đầu và cuối mỗi cảnh để chuyển mượt
export const useSceneFade = (durationInFrames: number, pad = 12) => {
  const frame = useCurrentFrame();
  return interpolate(
    frame,
    [0, pad, durationInFrames - pad, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
};

// Spring xuất hiện (scale + trượt lên), có thể trễ (delay)
export const useEntrance = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, mass: 0.7, stiffness: 110 },
  });
  return {
    opacity: s,
    transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
  };
};
