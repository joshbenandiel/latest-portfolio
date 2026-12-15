import { useSyncExternalStore } from "react";

/* One switch for every animation on the site that runs by itself. */

let playing = true;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function toggle() {
  playing = !playing;
  // CSS animations are paused in global.css.
  document.documentElement.dataset.motion = playing ? "playing" : "paused";
  for (const listener of listeners) listener();
}

export function useMotion() {
  return {
    playing: useSyncExternalStore(
      subscribe,
      () => playing,
      () => true,
    ),
    toggle,
  };
}
