"use client";

import { type ReactNode, useEffect, useRef } from "react";
import type { BlueprintPart } from "@/constants/blueprint";
import { DEMO } from "@/constants/text";
import type { DemoState } from "@/hooks/useDemo";
import { Artwork } from "../Artwork";
import { BlueprintTag } from "../BlueprintTag";
import styles from "./DemoPanel.module.css";

type Props = {
  part: BlueprintPart;
  demo: DemoState;
  /** Says what to do, then what happened. Read out when it changes. */
  message: string;
  /** Must say what is not real about the demo. */
  note: string;
  /** Shown instead of the scene in browsers without WebGL. */
  art: string;
  scene: ReactNode;
  /** A line of text on top of the scene. */
  caption?: ReactNode;
  /** The controls */
  children: ReactNode;
  /** A total or a button, beside the note */
  footer: ReactNode;
  onClose: () => void;
};

/** The frame shared by all demos: a message, a 3D scene, the controls and a note. */
export function DemoPanel({ part, demo, message, note, art, scene, caption, children, footer, onClose }: Props) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus({ preventScroll: true }), []);

  return (
    <div className={styles.panel}>
      <div className={styles.top}>
        <h4 ref={title} tabIndex={-1} className={styles.message}>
          <span role="status">{message}</span>
        </h4>
        <button type="button" className={styles.close} aria-label={DEMO.close} onClick={onClose} />
      </div>
      <div ref={demo.stage} className={styles.scene} data-panel>
        <BlueprintTag part={part} />
        {demo.supported ? (
          <div className={styles.canvas} aria-hidden="true">
            {scene}
          </div>
        ) : (
          <Artwork className={styles.canvas} src={art} alt="" />
        )}
        {caption && <p className={styles.caption}>{caption}</p>}
      </div>
      {children}
      <div className={styles.bottom}>
        <p className={styles.note}>{note}</p>
        {footer}
      </div>
    </div>
  );
}

type ChoiceProps = {
  badge: string;
  /** A color token of the 3D objects, such as "teal" */
  color: string;
  name: string;
  detail?: string;
  pressed?: boolean;
  disabled?: boolean;
  className?: string;
  ref?: (button: HTMLButtonElement | null) => void;
  onClick: () => void;
};

/** One of the large buttons under the scene. It keeps its focus while disabled. */
export function Choice({ badge, color, name, detail, pressed, disabled = false, className = "", ref, onClick }: ChoiceProps) {
  return (
    <li>
      <button
        ref={ref}
        type="button"
        className={`${styles.choice} ${className}`}
        style={{ "--color": `var(--clay-${color})` } as React.CSSProperties}
        aria-pressed={pressed}
        aria-disabled={disabled}
        onClick={disabled ? undefined : onClick}
      >
        <span className={styles.badge} aria-hidden="true">
          {badge}
        </span>
        <span className={styles.name}>{name}</span>
        {detail && <span className={styles.detail}>{detail}</span>}
      </button>
    </li>
  );
}
