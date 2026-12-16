"use client";

import { lineArt } from "@/constants/routes";
import { useBlueprint } from "@/hooks/useBlueprint";
import styles from "./Artwork.module.css";

type Props = { src: string; alt: string; className?: string };

/** A still picture of a 3D object. It floats gently on phones, and is a line drawing in blueprint mode. */
export function Artwork({ src, alt, className }: Props) {
  const { on } = useBlueprint();
  return (
    <div className={className}>
      <img className={styles.still} src={on ? lineArt(src) : src} width={1000} height={1000} alt={alt} loading="lazy" />
    </div>
  );
}
