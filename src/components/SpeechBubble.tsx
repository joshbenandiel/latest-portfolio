import styles from "./SpeechBubble.module.css";

type Props = { text: string; visible: boolean };

/** Decoration only: everything it says is also on the page, so screen readers skip it. */
export function SpeechBubble({ text, visible }: Props) {
  return (
    <div className={styles.place} aria-hidden="true">
      <p className={styles.bubble} data-visible={visible}>
        {text}
      </p>
    </div>
  );
}
