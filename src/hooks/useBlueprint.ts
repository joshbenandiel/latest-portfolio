import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { MEDIA } from "@/constants/media";
import type { BlueprintPart } from "@/constants/blueprint";

/** The part being inspected, the element it is drawn on, and the label that opened it. */
export type Inspected = { part: BlueprintPart; element: HTMLElement; label: HTMLElement };
type State = { on: boolean; inspected?: Inspected };

const OFF: State = { on: false };
let state = OFF;
const listeners = new Set<() => void>();

function change(next: State) {
  state = next;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Blueprint mode is shared by the whole page, including the 3D scenes. It is off after a reload. */
export function useBlueprint() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => OFF,
  );
}

export const inspect = (inspected?: Inspected) => change({ on: state.on, inspected });

/** Switches with a line of light that sweeps down the screen, where the browser supports it. */
export function toggleBlueprint() {
  const root = document.documentElement;
  const apply = () => {
    flushSync(() => change({ on: !state.on }));
    root.toggleAttribute("data-blueprint", state.on);
  };
  if (!("startViewTransition" in document) || window.matchMedia(MEDIA.reducedMotion).matches) return apply();
  root.toggleAttribute("data-blueprint-sweep", true);
  const done = () => root.toggleAttribute("data-blueprint-sweep", false);
  document.startViewTransition(apply).finished.then(done, done);
}
