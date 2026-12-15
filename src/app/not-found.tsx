import type { Metadata } from "next";
import Link from "next/link";
import { ART, ROUTE } from "@/constants/routes";
import { NOT_FOUND } from "@/constants/text";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: NOT_FOUND.title };

export default function NotFound() {
  return (
    <div className={`container ${styles.notFound}`}>
      <img src={ART.character} width={240} height={240} alt="" />
      <h1>{NOT_FOUND.title}</h1>
      <p>{NOT_FOUND.message}</p>
      <p>
        <Link href={ROUTE.home}>{NOT_FOUND.homeLink}</Link>
      </p>
    </div>
  );
}
