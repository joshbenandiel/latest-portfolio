"use client";

import type { CSSProperties, ReactNode } from "react";
import { layerArt, lineArt } from "@/constants/routes";
import type { Project } from "@/content/projects";
import { useBlueprint } from "@/hooks/useBlueprint";
import styles from "./Cover.module.css";

/** Project artwork in separate layers, put together in 3D by the styles. Has room for a button. */
export function Cover({ project, children }: { project: Project; children?: ReactNode }) {
  const { on } = useBlueprint();
  const layer = (name: string, className: string, width: number, height: number, style?: CSSProperties) => {
    const src = layerArt(project.cover, name);
    return (
      <img
        key={name}
        className={`${styles.layer} ${className}`}
        style={style}
        src={on ? lineArt(src) : src}
        width={width}
        height={height}
        alt=""
        loading="lazy"
      />
    );
  };

  return (
    <div className={styles.cover}>
      <div className={styles.stage} role="img" aria-label={project.coverAlt}>
        <div className={styles.space}>
          <div className={styles.set}>
            <div className={styles.window}>
              {layer("window", styles.screen, 1010, 730)}
              {project.pieces.map(({ box: [left, top, width, height], move: [x, y, z] }, index) =>
                layer(`piece-${index + 1}`, styles.piece, width, height, {
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${width}%`,
                  height: `${height}%`,
                  "--x": x,
                  "--y": y,
                  "--z": z,
                } as CSSProperties),
              )}
            </div>
            {layer("phone", styles.phone, 350, 710)}
            {layer("orb-1", styles.lowOrb, 138, 138)}
            {layer("orb-2", styles.highOrb, 112, 112)}
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
