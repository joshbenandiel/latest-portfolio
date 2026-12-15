"use client";

import { MOTION } from "@/constants/text";
import { useMotion } from "@/hooks/useMotion";
import styles from "./MotionToggle.module.css";

/** Pauses and resumes every animation on the site. */
export function MotionToggle() {
  const { playing, toggle } = useMotion();
  return (
    <button type="button" className={styles.toggle} onClick={toggle}>
      {playing ? MOTION.pause : MOTION.play}
    </button>
  );
}
