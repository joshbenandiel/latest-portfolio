import Link from "next/link";
import { ROUTE } from "@/constants/routes";
import { NAV, SITE } from "@/constants/text";
import styles from "./Header.module.css";
import { Logo } from "./Logo";
import { BlueprintSwitch } from "./BlueprintSwitch";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href={ROUTE.home} className={styles.home} aria-label={SITE.ownerName}>
          <Logo />
          <span className={styles.name}>{SITE.ownerName}</span>
        </Link>
        <nav className={styles.nav} aria-label={NAV.mainLabel}>
          <ul className={styles.links}>
            <li>
              <Link href={ROUTE.projects}>{NAV.projects}</Link>
            </li>
            <li>
              <Link href={ROUTE.about}>{NAV.about}</Link>
            </li>
            <li>
              <Link href={ROUTE.contact}>{NAV.contact}</Link>
            </li>
            {/* Becomes a link once public/resume.pdf exists. */}
            <li className={styles.pending}>{NAV.resume}</li>
          </ul>
        </nav>
        <BlueprintSwitch />
      </div>
    </header>
  );
}
