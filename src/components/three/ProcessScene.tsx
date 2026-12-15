"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { type ComponentType, type RefObject, useRef } from "react";
import { type Group, MathUtils } from "three";
import { Moving, MovingContext } from "./Moving";
import { BrowserWindow, CodeKey, Rocket } from "./Objects";
import { StudioLights } from "./Studio";

type Item = { id: string; Model: ComponentType; tilt: [x: number, y: number, z: number]; lift: number };

/** One object per step. `lift` is how far it rises while its step scrolls past. */
const ITEMS: Item[] = [
  { id: "design", Model: BrowserWindow, tilt: [0.15, -0.35, 0], lift: 0.2 },
  { id: "build", Model: CodeKey, tilt: [0.2, -0.4, 0.05], lift: 0.2 },
  { id: "launch", Model: Rocket, tilt: [0.15, -0.4, -0.35], lift: 1.6 },
];

function sway(group: Group, time: number) {
  group.rotation.y = Math.sin(time * 0.9) * 0.15;
  group.position.y = Math.sin(time * 1.5) * 0.08;
}

type ModelsProps = { playing: boolean; progress: RefObject<number> };

function Models({ playing, progress }: ModelsProps) {
  const groups = useRef<(Group | null)[]>([]);

  // Follows the scroll position, so it also works while other motion is paused.
  useFrame((_, frameDelta) => {
    if (!playing) return;
    const delta = Math.min(frameDelta, 0.1);
    const position = progress.current * ITEMS.length;
    const active = Math.min(ITEMS.length - 1, Math.floor(position));

    groups.current.forEach((group, index) => {
      if (!group) return;
      const { tilt, lift } = ITEMS[index];
      // From -0.5 to 0.5 while this object's step crosses the screen.
      const offset = MathUtils.clamp(position - index - 0.5, -0.5, 0.5);
      const scale = MathUtils.damp(group.scale.x, index === active ? 1 : 0.001, 9, delta);
      group.visible = scale > 0.01;
      group.scale.setScalar(scale);
      group.rotation.y = MathUtils.damp(group.rotation.y, tilt[1] + offset * 1.8, 8, delta);
      group.position.y = MathUtils.damp(group.position.y, offset * lift, 8, delta);
    });
  });

  return ITEMS.map(({ id, Model, tilt }, index) => (
    <group
      key={id}
      ref={(node) => {
        groups.current[index] = node;
      }}
      rotation={tilt}
      scale={index === 0 ? 1 : 0.001}
    >
      <Moving pose={sway}>
        <Model />
      </Moving>
    </group>
  ));
}

type Props = ModelsProps & {
  /** Whether the objects also move by themselves. */
  moving: boolean;
  onReady: () => void;
};

export default function ProcessScene({ moving, onReady, ...models }: Props) {
  return (
    <Canvas
      flat
      shadows
      dpr={[1, 2]}
      frameloop={models.playing ? "always" : "demand"}
      camera={{ position: [0, 0, 10.5], fov: 30 }}
      onCreated={onReady}
    >
      <StudioLights />
      <MovingContext value={moving}>
        <Models {...models} />
      </MovingContext>
    </Canvas>
  );
}
