"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { BlueprintPart } from "@/constants/blueprint";
import { ART } from "@/constants/routes";
import { RACE } from "@/constants/text";
import { HORSES } from "@/content/demos";
import { type DemoProps, useDemo } from "@/hooks/useDemo";
import { Choice, DemoPanel } from "./DemoPanel";
import panel from "./DemoPanel.module.css";
import styles from "./HorseRace.module.css";
import { COUNTDOWN, DISTANCE, type Runner, distanceAt, drawRace, lastFinish, raceEnd } from "./race";

const RaceScene = dynamic(() => import("../three/RaceScene"), { ssr: false });

type Race = { pick: number; runners: Runner[] };

/** Pick a horse and watch the race. The points are only for fun. */
export function HorseRace({ covered, onClose }: DemoProps) {
  const demo = useDemo(covered);
  const { running, still } = demo;
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  /** Seconds since the start. Below 0 the horses wait at the line. */
  const clock = useRef(-COUNTDOWN);
  const [race, setRace] = useState<Race>();
  const [places, setPlaces] = useState<number[]>();
  const [finished, setFinished] = useState(false);
  const [points, setPoints] = useState(0);

  // The race waits while it is off the screen.
  useEffect(() => {
    if (!race || !running) return;
    const { runners, pick } = race;
    const end = raceEnd(runners);
    const result = lastFinish(runners);
    let frame = 0;
    let last = performance.now();
    let shown = "";

    const tick = (now: number) => {
      const before = clock.current;
      // With reduced motion, go straight to the result.
      clock.current = still ? end : before + Math.min(Math.max(now - last, 0) / 1000, 0.1);
      last = now;

      const distances = runners.map((runner) => distanceAt(runner, clock.current));
      distances.forEach((distance, horse) => {
        cells.current[horse]?.style.setProperty("--run", String(Math.min(distance / DISTANCE, 1)));
      });
      const order = distances.map((distance) => distances.filter((other) => other > distance).length);
      if (clock.current > 0 && shown !== order.join()) {
        shown = order.join();
        setPlaces(order);
      }
      if (before < result && clock.current >= result) {
        setFinished(true);
        if (runners[pick].place === 0) setPoints((total) => total + HORSES[pick].points);
      }
      if (clock.current < end) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [race, running, still]);

  const again = () => {
    clock.current = -COUNTDOWN;
    for (const cell of cells.current) cell?.style.removeProperty("--run");
    setRace(undefined);
    setPlaces(undefined);
    setFinished(false);
    cells.current[0]?.focus({ preventScroll: true });
  };

  const say = () => {
    if (!race) return RACE.ask;
    const { pick, runners } = race;
    if (!finished) return RACE.cheer(HORSES[pick].name);
    const winner = runners.findIndex(({ place }) => place === 0);
    return winner === pick ? RACE.won(HORSES[pick].name, HORSES[pick].points) : RACE.lost(HORSES[winner].name);
  };

  return (
    <DemoPanel
      part={BlueprintPart.HorseRace}
      demo={demo}
      message={say()}
      note={RACE.note}
      art={ART.games}
      onClose={onClose}
      scene={
        <RaceScene
          playing={demo.playing}
          clock={clock}
          runners={race?.runners}
          pick={race?.pick}
          finished={finished}
          onReady={demo.onReady}
        />
      }
      footer={
        finished ? (
          <button type="button" className={panel.action} onClick={again}>
            {RACE.again}
          </button>
        ) : (
          <p className={panel.total}>{RACE.points(points)}</p>
        )
      }
    >
      <ul className={panel.choices}>
        {HORSES.map(({ name, color, points: prize }, horse) => (
          <Choice
            key={name}
            ref={(element) => {
              cells.current[horse] = element;
            }}
            className={styles.runner}
            badge={String(horse + 1)}
            color={color}
            name={name}
            detail={places ? RACE.places[places[horse]] : RACE.prize(prize)}
            pressed={race?.pick === horse}
            disabled={race !== undefined}
            onClick={() => setRace({ pick: horse, runners: drawRace(HORSES) })}
          />
        ))}
      </ul>
    </DemoPanel>
  );
}
