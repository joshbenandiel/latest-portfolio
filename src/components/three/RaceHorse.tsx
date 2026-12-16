import { useFrame } from "@react-three/fiber";
import { type RefObject, useRef } from "react";
import type { Group } from "three";
import { Ball, Block, type Clay, Stick } from "./Objects";

export type HorsePose = { distance: number; speed: number };

type Props = {
  color: Clay;
  /** Its place in `poses`. Also keeps the horses from stepping in time. */
  index: number;
  poses: RefObject<HorsePose[]>;
  playing: boolean;
  winner: boolean;
};

/** How far one full step takes it. */
const STRIDE = 3.3;
const FULL_SPEED = 7;

/** Where each leg is fixed, and when it moves within one stride. */
const LEGS = [
  { x: 0.52, z: 0.17, phase: 0 },
  { x: 0.52, z: -0.17, phase: 0.7 },
  { x: -0.55, z: 0.17, phase: 2.9 },
  { x: -0.55, z: -0.17, phase: 3.6 },
];

const SIDES = [-1, 1];

/** A horse and rider, built from simple shapes. It faces right and gallops as fast as it moves. */
export function RaceHorse({ color, index, poses, playing, winner }: Props) {
  const horse = useRef<Group>(null);
  const body = useRef<Group>(null);
  const neck = useRef<Group>(null);
  const tail = useRef<Group>(null);
  const hips = useRef<(Group | null)[]>([]);
  const knees = useRef<(Group | null)[]>([]);

  useFrame(({ clock }) => {
    if (!horse.current || !body.current || !neck.current || !tail.current) return;
    const { distance, speed } = poses.current[index];
    const effort = Math.min(speed / FULL_SPEED, 1);
    const rest = 1 - effort;
    const time = playing ? clock.elapsedTime + index * 1.7 : 0;
    const stride = (distance / STRIDE) * Math.PI * 2 + index * 1.3;

    horse.current.position.x = distance;
    const hop = winner ? Math.abs(Math.sin(time * 5)) * 0.22 * rest : 0;
    body.current.position.y = Math.sin(stride + 1) * 0.09 * effort + hop;
    body.current.rotation.z = Math.sin(stride) * 0.08 * effort;
    neck.current.rotation.z = -(0.22 + Math.sin(stride + 0.4) * 0.14) * effort + Math.sin(time * 1.6) * 0.05 * rest;
    tail.current.rotation.z = (Math.sin(stride + 2) * 0.15 - 0.75) * effort;
    tail.current.rotation.y = Math.sin(time * 2.2) * 0.25 * rest;
    LEGS.forEach(({ phase }, leg) => {
      const hip = hips.current[leg];
      const knee = knees.current[leg];
      if (!hip || !knee) return;
      hip.rotation.z = Math.sin(stride + phase) * 0.8 * effort;
      // The lower leg folds while the leg swings forward.
      knee.rotation.z = -Math.max(0, Math.cos(stride + phase)) * 1.3 * effort;
    });
  });

  return (
    <group ref={horse}>
      <group ref={body}>
        <Stick length={0.95} radius={0.33} at={[0, 1.2, 0]} angle={Math.PI / 2} color={color} />
        {LEGS.map(({ x, z }, leg) => (
          <group
            key={leg}
            ref={(group) => {
              hips.current[leg] = group;
            }}
            position={[x, 1.02, z]}
          >
            <Stick length={0.36} radius={0.12} at={[0, -0.2, 0]} angle={0} color={color} />
            <group
              ref={(group) => {
                knees.current[leg] = group;
              }}
              position={[0, -0.46, 0]}
            >
              <Stick length={0.36} radius={0.075} at={[0, -0.2, 0]} angle={0} color={color} />
              <Block size={[0.2, 0.13, 0.17]} at={[0.03, -0.49, 0]} color="ink" />
            </group>
          </group>
        ))}

        <group ref={neck} position={[0.6, 1.35, 0]}>
          <Stick length={0.6} radius={0.18} at={[0.22, 0.32, 0]} angle={-0.62} color={color} />
          <Stick length={0.34} radius={0.15} at={[0.62, 0.62, 0]} angle={1.1} color={color} />
          <Ball radius={0.13} at={[0.8, 0.53, 0]} color={color} />
          <Stick length={0.62} radius={0.07} at={[0.08, 0.43, 0]} angle={-0.62} color="ink" />
          {SIDES.map((side) => (
            <group key={side}>
              <Stick length={0.1} radius={0.045} at={[0.42, 0.86, side * 0.08]} angle={0.15} color={color} />
              <Ball radius={0.035} at={[0.63, 0.69, side * 0.135]} color="ink" />
            </group>
          ))}
        </group>

        <group ref={tail} position={[-0.78, 1.35, 0]}>
          <Stick length={0.55} radius={0.085} at={[-0.14, -0.3, 0]} angle={-0.4} color="ink" />
        </group>

        {/* The rider leans forward over the saddle. */}
        <Block size={[0.5, 0.09, 0.6]} at={[0.02, 1.53, 0]} color="ink" />
        {SIDES.map((side) => (
          <group key={side}>
            <Stick length={0.34} radius={0.08} at={[0.12, 1.5, side * 0.34]} angle={0.7} color="mist" />
            <Stick length={0.34} radius={0.055} at={[0.42, 1.8, side * 0.16]} angle={1.15} color="ink" />
          </group>
        ))}
        <Stick length={0.36} radius={0.17} at={[0.12, 1.85, 0]} angle={-0.75} color="ink" />
        <Ball radius={0.17} at={[0.4, 2.16, 0]} color="mist" />
        <Ball radius={0.18} at={[0.38, 2.2, 0]} color={color} />
      </group>
    </group>
  );
}
