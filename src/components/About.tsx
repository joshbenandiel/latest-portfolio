"use client";

import { type CSSProperties, useRef } from "react";
import { SECTION_ID } from "@/constants/routes";
import { ABOUT } from "@/constants/text";
import { BlueprintPart } from "@/constants/blueprint";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import styles from "./About.module.css";
import { BlueprintTag } from "./BlueprintTag";

/** 0 as the paragraph enters near the bottom, 1 once it is around the middle. */
const readingProgress = (element: HTMLElement) => {
  const { top, height } = element.getBoundingClientRect();
  return (window.innerHeight * 0.85 - top) / (height + window.innerHeight * 0.3);
};

export function About() {
  const statement = useRef<HTMLParagraphElement>(null);
  useScrollProgress(statement, readingProgress);
  const words = ABOUT.statement.split(" ");
  // Leaves room for the last word to finish lighting up.
  const startOf = (index: number) => (index / words.length) * 0.9;

  return (
    <section id={SECTION_ID.about} className={`container ${styles.section}`} aria-labelledby="about-title">
      <BlueprintTag part={BlueprintPart.About} />
      <h2 id="about-title">{ABOUT.title}</h2>
      <p ref={statement} className={styles.statement}>
        {words.map((word, index) => (
          <span key={index} style={{ "--at": startOf(index) } as CSSProperties}>
            {word}{" "}
          </span>
        ))}
      </p>
      <div className={styles.columns}>
        <div className={styles.column}>
          <h3>{ABOUT.skillsTitle}</h3>
          <dl>
            {ABOUT.skills.map(({ group, items }) => (
              <div key={group} className={styles.row}>
                <dt>{group}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.column}>
          <h3>{ABOUT.experienceTitle}</h3>
          <ul>
            {ABOUT.experience.map(({ dates, role, note }) => (
              <li key={role} className={styles.row}>
                <span className={styles.muted}>{dates}</span>
                <span>{role}</span>
                <span className={styles.note}>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
