import { useFrame } from "@react-three/fiber";
import { createContext, type ReactNode, useContext, useRef } from "react";
import type { Group } from "three";

/** Turns movement on or off for every <Moving> part inside a scene. */
export const MovingContext = createContext(true);

type Props = {
  /** Poses the group. `time` is in seconds, and 0 must be the resting pose. */
  pose: (group: Group, time: number) => void;
  children: ReactNode;
};

/** A part that keeps moving by itself, and carries on from the same pose after a pause. */
export function Moving({ pose, children }: Props) {
  const moving = useContext(MovingContext);
  const group = useRef<Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    if (!moving || !group.current) return;
    time.current += Math.min(delta, 0.1);
    pose(group.current, time.current);
  });

  return <group ref={group}>{children}</group>;
}
