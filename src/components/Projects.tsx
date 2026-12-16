"use client";

import Link from "next/link";
import { type CSSProperties, useRef } from "react";
import { ROUTE, SECTION_ID } from "@/constants/routes";
import { WORK } from "@/constants/text";
import { BlueprintPart } from "@/constants/blueprint";
import { type Project, projects } from "@/content/projects";
import { coveredByNext, useScrollProgress } from "@/hooks/useScrollProgress";
import { Cover } from "./Cover";
import styles from "./Projects.module.css";
import { BlueprintTag } from "./BlueprintTag";

export function Projects() {
  return (
    <section id={SECTION_ID.projects} className={`container ${styles.section}`} aria-labelledby="projects-title">
      <h2 id="projects-title">{WORK.title}</h2>
      <ul className={styles.stack}>
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </ul>
    </section>
  );
}

/** Cards stick to the top of the screen, and each one slides over the last. */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const card = useRef<HTMLLIElement>(null);
  useScrollProgress(card, coveredByNext);

  // Tabbing back to a card that is covered by the next one scrolls it into view.
  const reveal = () => {
    const item = card.current;
    const list = item?.parentElement;
    const next = item?.nextElementSibling;
    if (!item || !list || !next) return;
    if (next.getBoundingClientRect().top >= item.getBoundingClientRect().bottom) return;
    const gap = Number.parseFloat(getComputedStyle(list).rowGap) || 0;
    const offset = [...list.children]
      .slice(0, index)
      .reduce((total, child) => total + child.getBoundingClientRect().height + gap, 0);
    const stickyTop = Number.parseFloat(getComputedStyle(item).top) || 0;
    window.scrollTo({ top: list.getBoundingClientRect().top + window.scrollY + offset - stickyTop });
  };

  return (
    <li ref={card} className={styles.item} style={{ "--index": index } as CSSProperties}>
      <article className={styles.card}>
        <BlueprintTag part={BlueprintPart.ProjectCard} />
        <div className={styles.details}>
          <h3 className={styles.title}>
            <Link href={ROUTE.project(project.slug)} onFocus={reveal}>
              {project.title}
            </Link>
          </h3>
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
              <dd>{project.stack.map(({ name }) => name).join(", ")}</dd>
            </div>
          </dl>
        </div>
        <Cover project={project} />
      </article>
    </li>
  );
}
