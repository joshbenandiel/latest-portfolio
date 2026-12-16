import { type RefObject, useEffect } from "react";
import { MEDIA } from "@/constants/media";
import { useMediaQuery } from "./useMediaQuery";

type Measure = (element: HTMLElement) => number;

type Tracker = {
  element: HTMLElement;
  measure: Measure;
  onChange?: (progress: number) => void;
  /** The value on screen, which follows the scroll position. */
  progress: number;
};

const GLIDE = 90; // milliseconds in which most of the distance is covered
const SETTLED = 0.0002;

const trackers = new Set<Tracker>();
let frame = 0;
let last = 0;

const target = ({ element, measure }: Tracker) => Math.min(1, Math.max(0, measure(element)));

const write = ({ element, progress }: Tracker) => element.style.setProperty("--progress", progress.toFixed(4));

/**
 * Moves every value toward the scroll position. A mouse wheel scrolls in steps, so
 * following it exactly would make the animation step too. All positions are read
 * before anything is written, so the browser works out the layout once per frame.
 */
function update(now: number) {
  const step = 1 - Math.exp(-(now - last) / GLIDE);
  last = now;
  let moving = false;
  const changed: Tracker[] = [];

  for (const tracker of trackers) {
    const distance = target(tracker) - tracker.progress;
    if (distance !== 0) {
      const settled = Math.abs(distance) < SETTLED;
      tracker.progress += settled ? distance : distance * step;
      if (!settled) moving = true;
      changed.push(tracker);
    }
    tracker.onChange?.(tracker.progress);
  }
  changed.forEach(write);
  frame = moving ? requestAnimationFrame(update) : 0;
}

function schedule() {
  if (frame) return;
  last = performance.now();
  frame = requestAnimationFrame(update);
}

function track(tracker: Tracker) {
  if (trackers.size === 0) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  trackers.add(tracker);
}

function untrack(tracker: Tracker) {
  trackers.delete(tracker);
  if (trackers.size > 0) return;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  cancelAnimationFrame(frame);
  frame = 0;
}

/**
 * Tracks how far an element has scrolled, from 0 to 1, and writes it to the
 * --progress CSS variable. The value glides after the scroll position. Visitors
 * who prefer reduced motion never get the variable, so styles must look finished
 * without it.
 *
 * `measure` and `onChange` must be stable: define them outside the component
 * or wrap them in useCallback.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  measure: Measure,
  onChange?: (progress: number) => void,
) {
  const reducedMotion = useMediaQuery(MEDIA.reducedMotion);

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    const tracker: Tracker = { element, measure, onChange, progress: 0 };
    tracker.progress = target(tracker);
    write(tracker);
    onChange?.(tracker.progress);
    track(tracker);
    return () => {
      untrack(tracker);
      element.style.removeProperty("--progress");
    };
  }, [ref, measure, onChange, reducedMotion]);
}

/**
 * 0 when a tall section reaches the top of the screen, 1 when its end does.
 * Where the section is not tall, it takes half a screen of scrolling instead.
 */
export const throughPinned: Measure = (element) => {
  const { top, height } = element.getBoundingClientRect();
  return -top / Math.max(window.innerHeight / 2, height - window.innerHeight);
};

/** 0 when the element's top passes the middle of the screen, 1 when its end does. */
export const throughCenter: Measure = (element) => {
  const { top, height } = element.getBoundingClientRect();
  return (window.innerHeight / 2 - top) / height;
};

/** 0 as the element starts to enter the screen, 1 once it is well inside. */
export const entering: Measure = (element) => {
  const { top } = element.getBoundingClientRect();
  return (window.innerHeight - top) / (window.innerHeight * 0.8);
};

/** 0 as the element's top enters the screen, 1 when its end does. */
export const throughScreen: Measure = (element) => {
  const { top, height } = element.getBoundingClientRect();
  return (window.innerHeight - top) / height;
};
