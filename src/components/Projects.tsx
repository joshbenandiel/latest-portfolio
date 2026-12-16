"use client";

import { type CSSProperties, useCallback, useRef, useState } from "react";
import { SECTION_ID } from "@/constants/routes";
import { WORK } from "@/constants/text";
import { BlueprintPart } from "@/constants/blueprint";
import { type Project, projects } from "@/content/projects";
import { coveredByNext, useScrollProgress } from "@/hooks/useScrollProgress";
import { Playable } from "./Playable";
import styles from "./Projects.module.css";
import { BlueprintTag } from "./BlueprintTag";

export function Projects() {
  return (
    <section id={SECTION_ID.projects} className={`container ${styles.section}`} aria-labelledby="projects-title">
      <div className={styles.heading}>
        <h2 id="projects-title">{WORK.title}</h2>
        <p>{WORK.note}</p>
      </div>
      <ul className={styles.stack}>
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </ul>
    </section>
  );
}

/** Cards stick to the top of the screen, and each one slides over the last. */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const card = useRef<HTMLLIElement>(null);
  // The edge of a covered card stays in view, so it never reaches exactly 1.
  const [covered, setCovered] = useState(false);
  const onProgress = useCallback((progress: number) => setCovered(progress > 0.95), []);
  useScrollProgress(card, coveredByNext, onProgress);

  return (
    <li ref={card} className={styles.item} style={{ "--index": index } as CSSProperties}>
      <article className={styles.card}>
        <BlueprintTag part={BlueprintPart.ProjectCard} />
        <div className={styles.details}>
          <h3 className={styles.title}>{project.title}</h3>
          <p>{project.summary}</p>
          <dl className={styles.facts}>
            <div>
              <dt>{WORK.role}</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>{WORK.platforms}</dt>
              <dd>{project.platforms}</dd>
            </div>
            <div>
              <dt>{WORK.stack}</dt>
              <dd>{project.stack.join(", ")}</dd>
            </div>
          </dl>
        </div>
        <Playable project={project} covered={covered} />
      </article>
    </li>
  );
}
