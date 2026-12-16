"use client";

import dynamic from "next/dynamic";
import { type PointerEvent, useCallback, useRef, useState } from "react";
import { ART, CONTACT_LINK, SECTION_ID } from "@/constants/routes";
import { CONTACT } from "@/constants/text";
import { BlueprintPart } from "@/constants/blueprint";
import { useLive3D } from "@/hooks/useLive3D";
import { entering, useScrollProgress } from "@/hooks/useScrollProgress";
import { Artwork } from "./Artwork";
import styles from "./Contact.module.css";
import { ContactForm } from "./ContactForm";
import { BlueprintTag } from "./BlueprintTag";

const ContactScene = dynamic(() => import("./three/ContactScene"), { ssr: false });

/** Closes every page. The envelope follows the answers in the form beside it. */
export function Contact() {
  const footer = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const { live, visible } = useLive3D(scene);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(0);

  const onProgress = useCallback((value: number) => {
    progress.current = value;
  }, []);
  useScrollProgress(footer, entering, onProgress);

  const followPointer = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    pointer.current.x = ((event.clientX - left) / width) * 2 - 1;
    pointer.current.y = ((event.clientY - top) / height) * 2 - 1;
  };

  return (
    <footer ref={footer} id={SECTION_ID.contact} className={`container ${styles.footer}`}>
      <div className={styles.panel} onPointerMove={live ? followPointer : undefined}>
        <h2>{CONTACT.title}</h2>
        <div className={styles.text}>
          <p>{CONTACT.body}</p>
          <ul className={styles.links}>
            <li>
              <a href={CONTACT_LINK.email}>{CONTACT.email}</a>
            </li>
            <li>
              <a href={CONTACT_LINK.github}>{CONTACT.github}</a>
            </li>
            <li>
              <a href={CONTACT_LINK.linkedin}>{CONTACT.linkedin}</a>
            </li>
          </ul>
        </div>
        <ContactForm onStep={setStep} onSend={() => setSent((count) => count + 1)} />
        <div ref={scene} className={styles.scene} data-live={live && ready}>
          <BlueprintTag part={BlueprintPart.LetterStory} />
          <Artwork className={styles.still} src={ART.envelope} alt="" />
          {live && (
            <div className={styles.live} aria-hidden="true">
              <ContactScene
                playing={visible}
                step={step}
                sent={sent}
                progress={progress}
                pointer={pointer}
                onReady={() => setReady(true)}
              />
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
