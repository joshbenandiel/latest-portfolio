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
    </>
  );
}
