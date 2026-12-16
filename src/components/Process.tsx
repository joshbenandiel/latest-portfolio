"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { ART } from "@/constants/routes";
import { PROCESS } from "@/constants/text";
import { BlueprintPart } from "@/constants/blueprint";
import { useLive3D } from "@/hooks/useLive3D";
import { throughCenter, useScrollProgress } from "@/hooks/useScrollProgress";
import { Artwork } from "./Artwork";
import styles from "./Process.module.css";
import { BlueprintTag } from "./BlueprintTag";

const ProcessScene = dynamic(() => import("./three/ProcessScene"), { ssr: false });

const STEPS = [
  { ...PROCESS.design, art: ART.design },
  { ...PROCESS.build, art: ART.build },
  { ...PROCESS.launch, art: ART.launch },
];

/** A pinned 3D object that changes as the steps beside it scroll past. */
export function Process() {
  const steps = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { live, visible } = useLive3D(steps);
  const [ready, setReady] = useState(false);

  const onProgress = useCallback((value: number) => {
    progress.current = value;
  }, []);
  useScrollProgress(steps, throughCenter, onProgress);

  return (
    <section className={`container ${styles.section}`} aria-labelledby="process-title">
      <h2 id="process-title">{PROCESS.title}</h2>
      <div ref={steps} className={styles.steps} data-live={live && ready}>
        <BlueprintTag part={BlueprintPart.Process} />
        {live && (
          <div className={styles.track} aria-hidden="true">
            <div className={styles.stage}>
              <ProcessScene playing={visible} progress={progress} onReady={() => setReady(true)} />
            </div>
          </div>
        )}
        {STEPS.map(({ title, body, art }) => (
          <div key={title} className={styles.step}>
            <Artwork className={styles.art} src={art} alt="" />
            <div className={styles.text}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
