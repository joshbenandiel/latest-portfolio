"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { ArtObject } from "@/constants/objects";
import { useLive3D } from "@/hooks/useLive3D";
import { useMotion } from "@/hooks/useMotion";
import styles from "./Artwork.module.css";

const ObjectScene = dynamic(() => import("./three/ObjectScene"), { ssr: false });

type Props = {
  src: string;
  alt: string;
  /** Shows this object in live 3D where possible. Without it, the image is always used. */
  object?: ArtObject;
  className?: string;
};

/** A floating picture of a 3D object, replaced by the object itself on larger screens. */
export function Artwork({ src, alt, object, className = "" }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const { live, visible } = useLive3D(container);
  const { playing } = useMotion();
  const [ready, setReady] = useState(false);
  const showScene = live && object !== undefined;

  return (
    <div ref={container} className={`${styles.art} ${className}`}>
      <img
        className={styles.still}
        src={src}
        width={1000}
        height={1000}
        alt={alt}
        loading="lazy"
        data-replaced={showScene && ready}
      />
      {showScene && (
        <div className={styles.scene} aria-hidden="true">
          <ObjectScene object={object} playing={playing && visible} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
