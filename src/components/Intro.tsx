"use client";

import Link from "next/link";
import { type FocusEvent, useCallback, useRef, useState } from "react";
import { ROUTE } from "@/constants/routes";
import { INTRO, SITE } from "@/constants/text";
import { BlueprintPart } from "@/constants/blueprint";
import { throughPinned, useScrollProgress } from "@/hooks/useScrollProgress";
import { Character } from "./Character";
import { Holograms } from "./Holograms";
import styles from "./Intro.module.css";
import { BlueprintTag } from "./BlueprintTag";

export function Intro() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  // The character reacts when the contact button is hovered or focused.
  const [excited, setExcited] = useState(false);

  const onProgress = useCallback((value: number) => {
    progress.current = value;
  }, []);
  useScrollProgress(section, throughPinned, onProgress);

  /** Tabbing back to the button while the first project covers it brings it back into view. */
  const reveal = ({ target }: FocusEvent) => {
    if (progress.current > 0.2 && target.matches(":focus-visible")) section.current?.scrollIntoView();
  };

  return (
    <section ref={section} className={styles.intro} aria-label={INTRO.label} onFocus={reveal}>
      <div className={`container ${styles.pinned}`}>
        <BlueprintTag part={BlueprintPart.Intro} className={styles.tag} />
        <h1 className={styles.greeting}>
          <span>{INTRO.greeting}</span> <span>{SITE.firstName}</span>
        </h1>
        <div className={styles.character}>
          <Holograms progress={progress} />
          <BlueprintTag part={BlueprintPart.Character} />
          <Character excited={excited} progress={progress} />
        </div>
        <div className={styles.text}>
          <p className={styles.statement}>{INTRO.statement}</p>
          <p className={styles.availability}>{INTRO.availability}</p>
        </div>
        <div className={styles.action}>
          <Link
            href={ROUTE.contact}
            className={styles.button}
            onPointerEnter={() => setExcited(true)}
            onPointerLeave={() => setExcited(false)}
            onFocus={() => setExcited(true)}
            onBlur={() => setExcited(false)}
          >
            {INTRO.contactButton}
          </Link>
        </div>
      </div>
    </section>
  );
}
