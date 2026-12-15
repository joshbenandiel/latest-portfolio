"use client";

import { type RefObject, useCallback, useRef, useState } from "react";
import { ART } from "@/constants/routes";
import { CHARACTER, SPEECH } from "@/constants/text";
import { MEDIA } from "@/constants/media";
import { useLive3D } from "@/hooks/useLive3D";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useMotion } from "@/hooks/useMotion";
import styles from "./Character.module.css";
import { CharacterCanvas, type Talk } from "./character/CharacterCanvas";
import { MotionToggle } from "./MotionToggle";
import { SpeechBubble } from "./SpeechBubble";

type Props = {
  /** Smiles, types faster and brightens the lights. */
  excited: boolean;
  /** Scroll progress from 0 to 1, which turns the head from side to side. */
  progress: RefObject<number>;
};

export function Character({ excited, progress }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const { visible } = useLive3D(container);
  const animated = !useMediaQuery(MEDIA.reducedMotion);
  const [ready, setReady] = useState(false);
  const { playing } = useMotion();
  const showScene = animated && ready;
  const [text, setText] = useState<string>(SPEECH.lines[0]);
  const [talking, setTalking] = useState(false);
  const spoken = useRef(0);

  const onTalk = useCallback((about: Talk) => {
    setText(about === "contact" ? SPEECH.contact : SPEECH.lines[spoken.current++ % SPEECH.lines.length]);
    setTalking(true);
  }, []);
  const onQuiet = useCallback(() => setTalking(false), []);

  return (
    <div ref={container} className={styles.character}>
      <div className={styles.stage} role="img" aria-label={CHARACTER.description}>
        {!showScene && <img className={styles.still} src={ART.character} width={800} height={800} alt="" />}
        {animated && (
          <div className={styles.scene}>
            <CharacterCanvas
              playing={playing && visible}
              excited={excited}
              progress={progress}
              onReady={() => setReady(true)}
              onTalk={onTalk}
              onQuiet={onQuiet}
            />
          </div>
        )}
      </div>
      {showScene && <SpeechBubble text={text} visible={talking && playing} />}
      {showScene && (
        <div className={styles.toggle}>
          <MotionToggle />
        </div>
      )}
    </div>
  );
}
