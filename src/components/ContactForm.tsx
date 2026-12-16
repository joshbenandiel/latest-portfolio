"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CONTACT_LINK } from "@/constants/routes";
import { CONTACT_FORM } from "@/constants/text";
import { BlueprintPart } from "@/constants/blueprint";
import styles from "./ContactForm.module.css";
import { BlueprintTag } from "./BlueprintTag";

const STEPS = CONTACT_FORM.steps;

enum Copy {
  Idle = "idle",
  Done = "done",
  Failed = "failed",
}

type Props = {
  /** Called with the new step: one per question, then the finished message. */
  onStep: (step: number) => void;
  /** Called when the visitor opens the message in their email app. */
  onSend: () => void;
};

/**
 * Two taps write a message, which the visitor can change before it opens in
 * their own email app. Nothing is stored or sent by the site.
 */
export function ContactForm({ onStep, onSend }: Props) {
  const id = useId();
  const [step, setStep] = useState(0);
  /** The picked choice of each step. */
  const [picked, setPicked] = useState<number[]>([]);
  /** The visitor's own version of the message, once they change it. */
  const [edited, setEdited] = useState<string>();
  const [copy, setCopy] = useState(Copy.Idle);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Moves keyboard and screen reader users along, but never on page load.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const goTo = (next: number) => {
    moved.current = true;
    setCopy(Copy.Idle);
    setStep(next);
    onStep(next);
  };
  const pick = (choice: number) => {
    // A new answer needs a new message. The same answer keeps their changes.
    if (choice !== picked[step]) setEdited(undefined);
    setPicked((all) => [...all.slice(0, step), choice, ...all.slice(step + 1)]);
    goTo(step + 1);
  };

  const ready = step === STEPS.length;
  const current = ready ? undefined : STEPS[step];
  const sentences = STEPS.map(({ choices }, index) => choices[picked[index]]?.says).join(" ");
  const message = edited ?? `${CONTACT_FORM.greeting}\n\n${sentences}`;
  const href = `${CONTACT_LINK.email}?subject=${encodeURIComponent(CONTACT_FORM.subject)}&body=${encodeURIComponent(message.replaceAll("\n", "\r\n"))}`;

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopy(Copy.Done);
    } catch {
      setCopy(Copy.Failed);
    }
  };

  return (
    <div className={styles.form}>
      <BlueprintTag part={BlueprintPart.ContactForm} />
      <div className={styles.progress} aria-hidden="true">
        {STEPS.map(({ text }, index) => (
          <span key={text} data-done={index < step} data-current={index === step} />
        ))}
      </div>
      <div key={step} className={styles.step}>
        <h3 ref={heading} id={`${id}-title`} tabIndex={-1}>
          {current ? current.text : CONTACT_FORM.ready}
        </h3>
        {current ? (
          <div className={styles.choices}>
            {current.choices.map(({ label }, index) => (
              <button key={label} type="button" aria-pressed={picked[step] === index} onClick={() => pick(index)}>
                {label}
              </button>
            ))}
          </div>
        ) : (
          <>
            <div className={styles.message}>
              <p id={`${id}-hint`}>{CONTACT_FORM.hint}</p>
              <textarea
                value={message}
                rows={5}
                maxLength={CONTACT_FORM.longest}
                aria-labelledby={`${id}-title`}
                aria-describedby={`${id}-hint`}
                onChange={(event) => {
                  setCopy(Copy.Idle);
                  setEdited(event.target.value);
                }}
              />
            </div>
            <div className={styles.actions}>
              <a className={styles.send} href={href} onClick={onSend}>
                {CONTACT_FORM.send}
              </a>
              <button type="button" className={styles.plain} onClick={copyMessage}>
                {CONTACT_FORM.copy}
              </button>
            </div>
          </>
        )}
      </div>
      <div className={styles.footer}>
        {step > 0 && (
          <button type="button" className={styles.plain} onClick={() => goTo(step - 1)}>
            {CONTACT_FORM.back}
          </button>
        )}
        <p role="status">
          {current && CONTACT_FORM.progress(step + 1, STEPS.length)}
          {copy === Copy.Done && CONTACT_FORM.copied}
          {copy === Copy.Failed && CONTACT_FORM.copyFailed}
        </p>
      </div>
    </div>
  );
}
