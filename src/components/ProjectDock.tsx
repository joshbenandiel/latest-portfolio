"use client";

import { useEffect, useState } from "react";
import { layerArt, lineArt } from "@/constants/routes";
import { WORK } from "@/constants/text";
import { projects } from "@/content/projects";
import { useBlueprint } from "@/hooks/useBlueprint";
import styles from "./ProjectDock.module.css";

/** The icons of the projects, in the header while one of them is on the screen. Shows which one, and links to the rest. */
export function ProjectDock() {
  const { on } = useBlueprint();
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    const scenes = projects.map(({ demo }) => document.getElementById(demo));
    const crossing = new Set<number>();
    // Watches the middle line of the screen. Where two scenes overlap, the later one is on top.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const index = scenes.indexOf(target as HTMLElement);
          if (isIntersecting) crossing.add(index);
          else crossing.delete(index);
        }
        setCurrent(Math.max(-1, ...crossing));
      },
      { rootMargin: "-50% 0px" },
    );
    for (const scene of scenes) if (scene) observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={styles.dock} data-shown={current >= 0} aria-label={WORK.title}>
      <ul>
        {projects.map(({ title, demo, cover }, index) => {
          const icon = layerArt(cover, "orb-1");
          return (
            <li key={demo}>
              <a href={`#${demo}`} aria-current={index === current ? "true" : undefined}>
                <img src={on ? lineArt(icon) : icon} width={138} height={138} alt="" />
                <span className={styles.label}>
                  <span>{title}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
