"use client";

import { Canvas } from "@react-three/fiber";
import type { RefObject } from "react";
import { MovingContext } from "./Moving";
import { ScreenStory } from "./ScreenStory";
import { StudioLights } from "./Studio";

type Props = {
  playing: boolean;
  /** From 0 to 1 across all steps. */
  progress: RefObject<number>;
  onReady: () => void;
};

export default function ProcessScene({ playing, progress, onReady }: Props) {
  return (
    <Canvas
      flat
      shadows
      dpr={[1, 2]}
      frameloop={playing ? "always" : "demand"}
      camera={{ position: [0, 0, 10.5], fov: 30 }}
      onCreated={onReady}
    >
      <StudioLights />
      <MovingContext value={playing}>
        <ScreenStory playing={playing} progress={progress} />
      </MovingContext>
    </Canvas>
  );
}
