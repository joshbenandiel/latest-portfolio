import styles from "./Artwork.module.css";

type Props = { src: string; alt: string; className?: string };

/** A still picture of a 3D object. It floats gently on phones. */
export function Artwork({ src, alt, className }: Props) {
  return (
    <div className={className}>
      <img className={styles.still} src={src} width={1000} height={1000} alt={alt} loading="lazy" />
    </div>
  );
}
