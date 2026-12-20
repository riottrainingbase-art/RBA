import Image from "next/image";
import styles from "./photo-band.module.css";

/**
 * Photo band — one real RBA photo in the location visual grammar:
 * ivory field, one panel, one gold hairline, a small letterspaced mark.
 * Photos are RBA's own clinic photos (fully consented), graded with the
 * shared duotone (shadows #121110 -> highlights #F5F2EA). Never stock,
 * never AI. See workspace/proactivity/site-visual-layer-2026-12-20/PLAN.md.
 */
export function PhotoBand({
  src,
  alt,
  width,
  height,
  en,
  ja,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  en: string;
  ja: string;
}) {
  return (
    <figure className={styles.band}>
      <div className={styles.panel}>
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 960px) 92vw, 880px" />
      </div>
      <span className={styles.rule} aria-hidden="true" />
      <span className={styles.en}>{en}</span>
      <span className={styles.ja}>{ja}</span>
    </figure>
  );
}
