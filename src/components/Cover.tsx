import type { Project } from "@/content/projects";
import { Artwork } from "./Artwork";
import styles from "./Cover.module.css";

/** Project artwork on its colored panel. */
export function Cover({ project }: { project: Project }) {
  return (
    <div className={styles.cover} data-panel={project.panel}>
      <Artwork className={styles.art} src={project.cover} alt={project.coverAlt} object={project.coverObject} />
    </div>
  );
}
