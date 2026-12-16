"use client";

import dynamic from "next/dynamic";
import { type CSSProperties, useMemo, useState } from "react";
import { BlueprintPart } from "@/constants/blueprint";
import { ART } from "@/constants/routes";
import { FINDER } from "@/constants/text";
import { HOMES, PRICE } from "@/content/demos";
import { type DemoProps, useDemo } from "@/hooks/useDemo";
import { DemoPanel } from "./DemoPanel";
import panel from "./DemoPanel.module.css";
import styles from "./HomeFinder.module.css";

const MapScene = dynamic(() => import("../three/MapScene"), { ssr: false });

/** 0 is any number of bedrooms, and the last one means that many or more. */
const BEDROOMS = [0, 1, 2, 3];
const MOST = BEDROOMS[BEDROOMS.length - 1];

/** Change the filters and watch the homes on the map follow. */
export function HomeFinder({ covered, onClose }: DemoProps) {
  const demo = useDemo(covered);
  const [most, setMost] = useState<number>(PRICE.start);
  const [bedrooms, setBedrooms] = useState(0);
  const [chosen, setChosen] = useState<number>();

  const matches = useMemo(
    () =>
      HOMES.map(
        (home) => home.price <= most && (bedrooms === 0 || Math.min(home.bedrooms, MOST) === bedrooms),
      ),
    [most, bedrooms],
  );
  const found = matches.flatMap((match, home) => (match ? [home] : []));

  const filter = (change: () => void) => {
    change();
    setChosen(undefined);
  };
  const showNext = () => {
    if (found.length > 0) setChosen(found.find((home) => chosen !== undefined && home > chosen) ?? found[0]);
  };

  return (
    <DemoPanel
      part={BlueprintPart.HomeFinder}
      demo={demo}
      message={chosen === undefined ? FINDER.found(found.length, HOMES.length) : FINDER.home(HOMES[chosen])}
      note={FINDER.note}
      art={ART.property}
      onClose={onClose}
      scene={<MapScene playing={demo.playing} matches={matches} chosen={chosen} onReady={demo.onReady} />}
      footer={
        <button type="button" className={panel.action} aria-disabled={found.length === 0} onClick={showNext}>
          {chosen === undefined ? FINDER.show : FINDER.next}
        </button>
      }
    >
      <div className={styles.filters}>
        <label className={styles.price}>
          {FINDER.upTo(most)}
          <input
            type="range"
            min={PRICE.lowest}
            max={PRICE.highest}
            step={PRICE.step}
            value={most}
            aria-valuetext={FINDER.upTo(most)}
            style={{ "--fill": (most - PRICE.lowest) / (PRICE.highest - PRICE.lowest) } as CSSProperties}
            onChange={(event) => filter(() => setMost(Number(event.target.value)))}
          />
        </label>
        <fieldset className={styles.bedrooms}>
          <legend>{FINDER.bedrooms}</legend>
          {BEDROOMS.map((number) => (
            <button
              key={number}
              type="button"
              aria-pressed={bedrooms === number}
              onClick={() => filter(() => setBedrooms(number))}
            >
              {number === 0 ? FINDER.any : number === MOST ? FINDER.orMore(number) : number}
            </button>
          ))}
        </fieldset>
      </div>
    </DemoPanel>
  );
}
