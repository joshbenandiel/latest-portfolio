import { useRef, useState } from "react";
import { MEDIA } from "@/constants/media";
import { supportsWebGL, useLive3D } from "./useLive3D";
import { useMediaQuery } from "./useMediaQuery";

/** Every demo gets these. `covered` is true while another card lies on top. */
export type DemoProps = { covered: boolean; onClose: () => void };

/** Decides when the 3D scene of a demo exists and moves. Unlike other scenes it also runs on phones, because the visitor opened it. */
export function useDemo(covered: boolean) {
  const stage = useRef<HTMLDivElement>(null);
  const { visible } = useLive3D(stage);
  const still = useMediaQuery(MEDIA.reducedMotion);
  const [supported] = useState(supportsWebGL);
  const [ready, setReady] = useState(false);
  const active = visible && !covered;
  return {
    stage,
    supported,
    /** The visitor prefers no movement, so everything jumps to its final state. */
    still,
    /** On the screen, with the scene loaded. */
    running: active && (ready || !supported),
    /** The scene may move. */
    playing: active && !still,
    /** Movement will be seen, so it is worth waiting for. */
    animated: supported && !still,
    onReady: () => setReady(true),
  };
}

export type DemoState = ReturnType<typeof useDemo>;
