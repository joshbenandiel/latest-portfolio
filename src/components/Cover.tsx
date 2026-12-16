import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { Artwork } from "./Artwork";
import styles from "./Cover.module.css";

/** Project artwork on its colored panel, with room for a button on top. */
export function Cover({ project, children }: { project: Project; children?: ReactNode }) {
  return (
    <div className={styles.cover} data-panel={project.panel}>
      <Artwork className={styles.art} src={project.cover} alt={project.coverAlt} />
      {children}
    </div>
  );
}
