"use client";

import { useRef } from "react";
import { ArtObject } from "@/constants/objects";
import { ART, CONTACT_LINK, SECTION_ID } from "@/constants/routes";
import { CONTACT } from "@/constants/text";
import { entering, useScrollProgress } from "@/hooks/useScrollProgress";
import { Artwork } from "./Artwork";
import styles from "./Contact.module.css";
import { ContactForm } from "./ContactForm";

/** Closes every page. */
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
        <ContactForm />
        <Artwork className={styles.art} src={ART.envelope} alt="" object={ArtObject.Envelope} />
      </div>
    </footer>
  );
}
