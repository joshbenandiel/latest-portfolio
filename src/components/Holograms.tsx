"use client";

import { type CSSProperties, type RefObject, useEffect, useRef } from "react";
import { HOLOGRAMS } from "@/constants/holograms";
import { MEDIA } from "@/constants/media";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useMotion } from "@/hooks/useMotion";
import styles from "./Holograms.module.css";

const REACH = 150; // pixels within which the cursor pushes a shape away
const PUSH = 1400;
const FLICK = 900;
const SPIN = 900; // degrees per second
const TAP_MARGIN = 24; // pixels around a shape that still count as a hit
const SPRING = 26;
const DRAG = 3.2;
const SPIN_SPRING = 9;
const TAP_DISTANCE = 10; // a longer move is a scroll or a drag
const FOLLOW = 6; // how quickly the shapes catch up with the scroll
const STAY_AWAKE = 250; // milliseconds
/** How far each shape travels while scrolling. Larger means nearer to the visitor. */
const NEARNESS = [0.75, 0.6, 1, 0.8, 0.95, 0.85];
const RISE = 0.3; // upward travel, as a part of the artwork's width
const TURN = 150; // degrees
type Props = {
  /** Scroll progress from 0 to 1, which moves the shapes apart. */
  progress: RefObject<number>;
};

/**
 * Floating shapes from the character artwork. They dodge the cursor, spin away
 * when clicked or tapped, and glide apart while scrolling.
 */
export function Holograms({ progress }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const { playing } = useMotion();
  const active = !useMediaQuery(MEDIA.reducedMotion) && playing;

  useEffect(() => {
    const element = container.current;
    if (!element || !active) return;

    const shapes = [...element.children].map((child, index) => ({
      element: child as HTMLElement,
      nearness: NEARNESS[index % NEARNESS.length],
      // Moved by the scroll, in pixels
      glideX: 0,
      glideY: 0,
      x: 0,
      y: 0,
      angle: 0,
      speedX: 0,
      speedY: 0,
      spin: 0,
    }));
    const cursor = { x: 0, y: 0, near: false };
    const pressed = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;
    let awakeUntil = 0;
    let scrolled = progress.current;

    /** Vector from a point on screen to each shape. */
    const from = (shape: (typeof shapes)[number], box: DOMRect, x: number, y: number) => {
      const dx = box.left + shape.element.offsetLeft + shape.glideX + shape.x - x;
      const dy = box.top + shape.element.offsetTop + shape.glideY + shape.y - y;
      return { dx, dy, distance: Math.hypot(dx, dy) || 1 };
    };

    const step = (now: number) => {
      frame = 0;
      const delta = Math.min((now - last) / 1000, 0.032);
      last = now;
      const box = element.getBoundingClientRect();
      const target = progress.current;
      scrolled += (target - scrolled) * (1 - Math.exp(-FOLLOW * delta));
      if (Math.abs(target - scrolled) < 0.0005) scrolled = target;
      let moving = scrolled !== target || now < awakeUntil;
      const places = shapes.map((shape) => from(shape, box, cursor.x, cursor.y));
      shapes.forEach((shape, index) => {
        const { dx, dy, distance } = places[index];
        const push = cursor.near ? Math.max(0, 1 - distance / REACH) * PUSH : 0;
        const slow = Math.exp(-DRAG * delta);
        shape.speedX = (shape.speedX + ((dx / distance) * push - shape.x * SPRING) * delta) * slow;
        shape.speedY = (shape.speedY + ((dy / distance) * push - shape.y * SPRING) * delta) * slow;
        shape.spin = (shape.spin - shape.angle * SPIN_SPRING * delta) * Math.exp(-DRAG * 0.6 * delta);
        shape.x += shape.speedX * delta;
        shape.y += shape.speedY * delta;
        shape.angle += shape.spin * delta;

        const still =
          push === 0 &&
          Math.abs(shape.x) + Math.abs(shape.y) + Math.abs(shape.angle) < 0.2 &&
          Math.abs(shape.speedX) + Math.abs(shape.speedY) + Math.abs(shape.spin) < 2;
        if (still) Object.assign(shape, { x: 0, y: 0, angle: 0, speedX: 0, speedY: 0, spin: 0 });
        else moving = true;

        // Each shape glides toward its side of the screen, but never past the edge.
        const { offsetLeft, offsetWidth } = shape.element;
        const fromMiddle = offsetLeft - element.offsetWidth / 2;
        const side = Math.sign(fromMiddle);
        const room = Math.max(0, window.innerWidth / 2 - Math.abs(fromMiddle) - offsetWidth);
        const travel = scrolled * shape.nearness;
        shape.glideX = side * room * travel;
        shape.glideY = -element.offsetWidth * RISE * travel;
        const angle = shape.angle + side * TURN * travel;
        shape.element.style.transform =
          still && scrolled === 0
            ? ""
            : `translate(${(shape.x + shape.glideX).toFixed(1)}px, ${(shape.y + shape.glideY).toFixed(1)}px) rotate(${angle.toFixed(1)}deg)`;
      });
      // Stops once everything is back in place
      if (moving) frame = requestAnimationFrame(step);
    };
    const wake = () => {
      awakeUntil = performance.now() + STAY_AWAKE;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const box = element.getBoundingClientRect();
      const visible = box.bottom > 0 && box.top < window.innerHeight;
      Object.assign(cursor, { x: event.clientX, y: event.clientY, near: visible });
      if (visible) wake();
    };
    const onDown = (event: PointerEvent) => {
      pressed.x = event.clientX;
      pressed.y = event.clientY;
    };
    const onUp = (event: PointerEvent) => {
      const { clientX: x, clientY: y, target } = event;
      if (Math.hypot(x - pressed.x, y - pressed.y) > TAP_DISTANCE) return;
      if (target instanceof Element && target.closest("a, button")) return;
      const box = element.getBoundingClientRect();
      for (const shape of shapes) {
        const { dx, dy, distance } = from(shape, box, x, y);
        if (distance > shape.element.offsetWidth / 2 + TAP_MARGIN) continue;
        shape.speedX += (dx / distance) * FLICK;
        shape.speedY += (dy / distance) * FLICK;
        shape.spin += dx < 0 ? -SPIN : SPIN;
        wake();
      }
    };
    const onLeave = () => {
      cursor.near = false;
    };

    const onScroll = () => {
      if (scrolled !== progress.current || progress.current < 1) wake();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [active, progress]);

  return (
    <div ref={container} className={styles.holograms} aria-hidden="true">
      {HOLOGRAMS.map(({ src, x, y, width }) => (
        <span key={src} style={{ "--x": x, "--y": y, "--width": width } as CSSProperties}>
          <img src={src} alt="" />
        </span>
      ))}
    </div>
  );
}
