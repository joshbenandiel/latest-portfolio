"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { WORK } from "@/constants/text";
import { Demo, type Project } from "@/content/projects";
import type { DemoProps } from "@/hooks/useDemo";
import { Cover } from "./Cover";
import styles from "./Cover.module.css";

const Loading = () => <div className={styles.cover} role="status" aria-label={WORK.loading} />;

// Next.js needs the options written out each time.
const DEMOS = {
  [Demo.DrinkStore]: dynamic<DemoProps>(() => import("./demos/DrinkStore").then((file) => file.DrinkStore), {
    ssr: false,
    loading: Loading,
  }),
  [Demo.VoiceRoom]: dynamic<DemoProps>(() => import("./demos/VoiceRoom").then((file) => file.VoiceRoom), {
    ssr: false,
    loading: Loading,
  }),
  [Demo.HorseRace]: dynamic<DemoProps>(() => import("./demos/HorseRace").then((file) => file.HorseRace), {
    ssr: false,
    loading: Loading,
  }),
  [Demo.HomeFinder]: dynamic<DemoProps>(() => import("./demos/HomeFinder").then((file) => file.HomeFinder), {
    ssr: false,
    loading: Loading,
  }),
};

/** Project artwork with a button that swaps it for a small demo. Nothing of the demo loads before that. */
export function Playable({ project, covered }: { project: Project; covered: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(false);

  if (playing) {
    const Opened = DEMOS[project.demo];
    return (
      <Opened
        covered={covered}
        onClose={() => {
          setPlaying(false);
          setPlayed(true);
        }}
      />
    );
  }
  return (
    <Cover project={project}>
      {/* After a demo, focus goes back to where the visitor was. */}
      <button ref={played ? focus : undefined} type="button" className={styles.play} onClick={() => setPlaying(true)}>
        {WORK.play[project.demo]}
      </button>
    </Cover>
  );
}

const focus = (button: HTMLButtonElement | null) => button?.focus({ preventScroll: true });
