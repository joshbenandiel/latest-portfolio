"use client";

import { type FocusEvent, type PointerEvent, useCallback, useRef, useState } from "react";
import { BlueprintPart } from "@/constants/blueprint";
import { SECTION_ID } from "@/constants/routes";
import { WORK } from "@/constants/text";
import { type Project, projects } from "@/content/projects";
import { PROGRESS, throughScreen, useScrollProgress } from "@/hooks/useScrollProgress";
import { BlueprintTag } from "./BlueprintTag";
import { Playable } from "./Playable";
import { ProjectDock } from "./ProjectDock";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <section id={SECTION_ID.projects} className={styles.section} aria-labelledby="projects-title">
      <ProjectDock />
      <ul>
        {projects.map((project, index) => (
          <ProjectScene key={project.demo} project={project} first={index === 0} />
        ))}
      </ul>
      <p className={`container ${styles.note}`}>{WORK.note}</p>
    </section>
  );
}

/** A full screen that stays while its app comes apart, until the next one slides over it. The first has the section title. */
function ProjectScene({ project, first }: { project: Project; first: boolean }) {
  const scene = useRef<HTMLLIElement>(null);
  const [covered, setCovered] = useState(false);
  const onProgress = useCallback(() => {
    const next = scene.current?.nextElementSibling;
    setCovered(!!next && next.getBoundingClientRect().top < window.innerHeight * 0.05);
  }, []);
  useScrollProgress(scene, throughScreen, onProgress, PROGRESS.own);

  /** Tabbing back to a scene that is under the next one brings it back into view. */
  const reveal = ({ target }: FocusEvent) => {
    if (covered && target.matches(":focus-visible")) scene.current?.scrollIntoView();
  };

  /** The app turns a little toward the mouse. */
  const lean = ({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) => {
    if (pointerType !== "mouse") return;
    currentTarget.style.setProperty("--lean-x", (clientX / window.innerWidth - 0.5).toFixed(3));
    currentTarget.style.setProperty("--lean-y", (clientY / window.innerHeight - 0.5).toFixed(3));
  };

  return (
    <li ref={scene} id={project.demo} className={styles.scene} onFocus={reveal}>
      <article className={styles.card} data-color={project.panel} onPointerMove={lean}>
        <BlueprintTag part={BlueprintPart.ProjectCard} className={styles.tag} />
        <div className={`container ${styles.content}`}>
          <div className={styles.intro}>
            {first && (
              <h2 id="projects-title" className={styles.heading}>
                {WORK.title}
              </h2>
            )}
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.summary}>{project.summary}</p>
          </div>
          <div className={styles.art}>
            <Playable project={project} covered={covered} />
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>{WORK.role}</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>{WORK.platforms}</dt>
              <dd>{project.platforms}</dd>
            </div>
            <div className={styles.stack}>
              <dt>{WORK.stack}</dt>
              {project.stack.map((tool) => (
                <dd key={tool}>{tool}</dd>
              ))}
            </div>
          </dl>
        </div>
      </article>
    </li>
  );
}
