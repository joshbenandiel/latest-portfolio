"use client";

import dynamic from "next/dynamic";
import { BLUEPRINT } from "@/constants/text";
import { toggleBlueprint, useBlueprint } from "@/hooks/useBlueprint";
import styles from "./BlueprintSwitch.module.css";

const BlueprintPanel = dynamic(() => import("./BlueprintPanel"), { ssr: false });

/** Shows how the site is built: the page turns into a blueprint with parts to inspect. */
export function BlueprintSwitch() {
  const { on } = useBlueprint();
  return (
    <>
      <button type="button" className={styles.switch} aria-pressed={on} onClick={toggleBlueprint}>
        <span className={styles.icon} aria-hidden="true" />
        {BLUEPRINT.switch}
      </button>
      {/* Named here, because CSS Modules would rename it */}
      <span className={styles.line} style={{ viewTransitionName: "blueprint-line" }} aria-hidden="true" />
      {on && <BlueprintPanel />}
      {on && (
        <svg className={styles.filters} aria-hidden="true">
          {/* Keeps only the edges of a picture, in the accent color */}
          <filter id="blueprint-lines" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feFlood floodColor="var(--bg)" result="paper" />
            <feMerge>
              <feMergeNode in="paper" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
            <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 1.4 1.4 0 -0.12" result="edges" />
            <feFlood floodColor="var(--accent)" />
            <feComposite operator="in" in2="edges" />
          </filter>
        </svg>
      )}
    </>
  );
}
