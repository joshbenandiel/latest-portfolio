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
      <button
        type="button"
        className={styles.switch}
        aria-label={BLUEPRINT.switch}
        title={BLUEPRINT.switch}
        aria-pressed={on}
        onClick={toggleBlueprint}
      >
        {/* A code sign, because the mode shows the real code */}
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
      </button>
      {/* Named here, because CSS Modules would rename it */}
      <span className={styles.line} style={{ viewTransitionName: "blueprint-line" }} aria-hidden="true" />
      {on && <BlueprintPanel />}
    </>
  );
}
