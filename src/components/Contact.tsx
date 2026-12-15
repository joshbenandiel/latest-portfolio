"use client";

import { useRef } from "react";
import { ArtObject } from "@/constants/objects";
import { ART, SECTION_ID } from "@/constants/routes";
import { CONTACT } from "@/constants/text";
import { entering, useScrollProgress } from "@/hooks/useScrollProgress";
import { Artwork } from "./Artwork";
import styles from "./Contact.module.css";
import { MotionToggle } from "./MotionToggle";

/** Closes every page. The entries become links once the addresses are known. */
export function Contact() {
  const footer = useRef<HTMLElement>(null);
  useScrollProgress(footer, entering);

  return (
    <footer ref={footer} id={SECTION_ID.contact} className={`container ${styles.footer}`}>
      <div className={styles.panel}>
        <div className={styles.text}>
          <h2>{CONTACT.title}</h2>
          <p>{CONTACT.body}</p>
          <ul className={styles.links}>
            <li>{CONTACT.email}</li>
            <li>{CONTACT.github}</li>
            <li>{CONTACT.linkedin}</li>
          </ul>
        </div>
        <Artwork className={styles.art} src={ART.envelope} alt="" object={ArtObject.Envelope} />
      </div>
      <MotionToggle />
    </footer>
  );
}
