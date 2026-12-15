"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { type ComponentType, useLayoutEffect } from "react";
import type { Group } from "three";
import { ArtObject } from "@/constants/objects";
import { Moving, MovingContext } from "./Moving";
import { Envelope } from "./Objects";
import { StudioLights } from "./Studio";

type Item = { Model: ComponentType; tilt: [x: number, y: number, z: number]; scale: number };

/* The still images in public/art use the same camera, tilt and scale. */
const ITEMS: Record<ArtObject, Item> = {
  [ArtObject.Envelope]: { Model: Envelope, tilt: [0.15, -0.4, 0.1], scale: 0.95 },
};

function sway(group: Group, time: number) {
  group.rotation.y = Math.sin(time * 0.9) * 0.35;
  group.rotation.x = Math.sin(time * 0.7) * 0.08;
  group.position.y = Math.sin(time * 1.5) * 0.07;
}

/** Fits the object to the shorter side, the way `object-fit: contain` fits the still image. */
function Fit() {
  const { camera, size, invalidate } = useThree();
  useLayoutEffect(() => {
    camera.zoom = Math.min(1, size.width / size.height);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);
  return null;
}

type Props = { object: ArtObject; playing: boolean; onReady: () => void };

export default function ObjectScene({ object, playing, onReady }: Props) {
  const { Model, tilt, scale } = ITEMS[object];
  return (
    <Canvas
      flat
      shadows
      dpr={[1, 2]}
      frameloop={playing ? "always" : "demand"}
      camera={{ position: [0, 0, 8], fov: 27 }}
      onCreated={onReady}
    >
      <Fit />
      <StudioLights />
      <MovingContext value={playing}>
        <Moving pose={sway}>
          <group rotation={tilt} scale={scale}>
            <Model />
          </group>
        </Moving>
      </MovingContext>
    </Canvas>
  );
}
