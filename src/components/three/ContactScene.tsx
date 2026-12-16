"use client";

import { Canvas } from "@react-three/fiber";
import { LetterStory, type LetterStoryProps } from "./LetterStory";
import { StudioLights } from "./Studio";

type Props = LetterStoryProps & { onReady: () => void };

export default function ContactScene({ onReady, ...story }: Props) {
  return (
    <Canvas
      flat
      shadows
      dpr={[1, 2]}
      frameloop={story.playing ? "always" : "demand"}
      camera={{ position: [0, 0, 10.5], fov: 30 }}
      onCreated={onReady}
    >
      <StudioLights />
      <LetterStory {...story} />
    </Canvas>
  );
}
