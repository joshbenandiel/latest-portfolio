import { type RefObject, useEffect } from "react";
import { MEDIA } from "@/constants/media";
import { useMediaQuery } from "./useMediaQuery";

type Measure = (element: HTMLElement) => number;

/**
 * Tracks how far an element has scrolled, from 0 to 1, and writes it to the
 * --progress CSS variable. Visitors who prefer reduced motion never get the
 * variable, so styles must look finished without it.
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

    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, measure(element)));
      element.style.setProperty("--progress", progress.toFixed(4));
      onChange?.(progress);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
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

/** 0 until the next sibling appears, 1 when it has covered this element. */
export const coveredByNext: Measure = (element) => {
  const next = element.nextElementSibling;
  if (!next) return 0;
  const { top } = element.getBoundingClientRect();
  return (window.innerHeight - next.getBoundingClientRect().top) / Math.max(1, window.innerHeight - top);
};
