import { ART } from "@/constants/routes";
import styles from "./Logo.module.css";

/** Each layer shows one part of the same picture, so the brackets can move by themselves. */
const LAYERS = [styles.open, styles.letter, styles.close];

/** The letter J between code brackets. Decoration only: give the parent link a label. */
export function Logo() {
  return (
    <span className={styles.logo} aria-hidden="true">
      {LAYERS.map((layer) => (
        <img key={layer} className={layer} src={ART.logo} width={194} height={133} alt="" />
      ))}
    </span>
  );
}
