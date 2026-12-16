import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type ReactNode, useEffect, useRef } from "react";
import { MathUtils, Vector3 } from "three";
import { StudioLights } from "./Studio";

type Props = { playing: boolean; onReady: () => void; children: ReactNode };

/** The canvas shared by all demos. */
export function DemoCanvas({ playing, onReady, children }: Props) {
  return (
    <Canvas
      flat
      shadows
      dpr={[1, 2]}
      // The card around it is scaled while scrolling, which must not change the size of the drawing.
      resize={{ offsetSize: true }}
      frameloop={playing ? "always" : "demand"}
      camera={{ fov: 30 }}
      onCreated={onReady}
    >
      <StudioLights />
      {children}
    </Canvas>
  );
}

/** How much of the way to go in this frame. Everything arrives at once when nothing may move. */
export const easing = (playing: boolean, delta: number, speed: number) =>
  playing ? 1 - Math.exp(-speed * Math.min(delta, 0.1)) : 1;

/** Draws a still scene again when one of these changes. A moving scene does that by itself. */
export function useRedraw(playing: boolean, ...changes: unknown[]) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!playing) invalidate();
  }, [playing, invalidate, ...changes]);
}

type Triple = readonly [x: number, y: number, z: number];
export type View = { from: Triple; at: Triple };

/** Moves the camera to a view, with a slight sway. `shape` is the width to height the view was made for. */
export function useView(playing: boolean, view: View, shape: number) {
  const now = useRef({ from: new Vector3(...view.from), at: new Vector3(...view.at) });
  const goal = useRef(new Vector3());
  useFrame(({ camera, size, clock }, delta) => {
    const ease = easing(playing, delta, 2.6);
    now.current.from.lerp(goal.current.set(...view.from), ease);
    now.current.at.lerp(goal.current.set(...view.at), ease);
    // Step back on narrow screens, so everything still fits.
    const room = MathUtils.clamp((shape * size.height) / size.width, 0.85, 1.6);
    camera.position.copy(now.current.from).sub(now.current.at).multiplyScalar(room).add(now.current.at);
    if (playing) camera.position.x += Math.sin(clock.elapsedTime * 0.5) * 0.35;
    camera.lookAt(now.current.at);
  }, -1);
}
