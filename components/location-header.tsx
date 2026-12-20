import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./location-header.module.css";

/**
 * Location visual system (2026-12-20 design, see SYSTEM.md in
 * workspace/proactivity/location-visuals-2026-12-20).
 *
 * Only two things change per place: the photo and the place name.
 * Palette, logo, type and spacing never change. Places without a real
 * clinic photo stay typographic — never fill with another place's photo.
 * Photos are RBA's own Instagram clinic photos (fully consented),
 * graded with the shared duotone (shadows #121110 -> highlights #F5F2EA).
 */
export type LocationVisual = {
  en: string;
  ja: string;
  photo?: string;
  photoAlt?: string;
};

export const locationVisuals = {
  saga: { en: "SAGA", ja: "佐賀", photo: "/locations/saga.jpg", photoAlt: "佐賀で開いたRBAクリニックで指導を受ける選手たち" },
  shizugawa: { en: "SHIZUGAWA", ja: "志津川", photo: "/locations/shizugawa.jpg", photoAlt: "志津川育成合宿に参加した選手たち" },
  kobe: { en: "KOBE", ja: "神戸" },
  fukuoka: { en: "FUKUOKA", ja: "福岡" },
  sendai: { en: "SENDAI", ja: "仙台" },
  itoman: { en: "ITOMAN, OKINAWA", ja: "沖縄・糸満" },
  kagoshima: { en: "KAGOSHIMA", ja: "鹿児島" },
  aichi: { en: "AICHI", ja: "愛知" },
} satisfies Record<string, LocationVisual>;

export type LocationKey = keyof typeof locationVisuals;

function Mark({ en, ja, large = false }: { en: string; ja: string; large?: boolean }) {
  return (
    <>
      <span className={styles.rule} aria-hidden="true" />
      <span className={large ? styles.enLarge : styles.en}>{en}</span>
      <span className={styles.ja}>{ja}</span>
    </>
  );
}

/** Full page header: small logo, one photo panel (or typographic mark), place name. */
export function LocationHeader({ en, ja, photo, photoAlt }: LocationVisual) {
  return (
    <section className={photo ? styles.header : `${styles.header} ${styles.headerTypo}`} aria-label={ja}>
      <Image className={styles.logo} src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={203} height={312} priority />
      {photo ? (
        <>
          <div className={styles.panel}>
            <Image src={photo} alt={photoAlt ?? ""} width={1476} height={984} sizes="(max-width: 960px) 92vw, 880px" />
          </div>
          <Mark en={en} ja={ja} />
        </>
      ) : (
        <Mark en={en} ja={ja} large />
      )}
    </section>
  );
}

/** Visual block only (photo panel or typographic mark + name row). No link — safe inside other cards. */
export function LocationVisualBlock({ en, ja, photo, photoAlt }: LocationVisual) {
  return (
    <>
      <span className={styles.cardVisual}>
        {photo ? (
          <Image src={photo} alt={photoAlt ?? ""} width={1476} height={984} sizes="(max-width: 700px) 92vw, 400px" />
        ) : (
          <span className={styles.cardTypo}>
            <Mark en={en} ja={ja} />
          </span>
        )}
      </span>
      {photo ? (
        <span className={styles.cardName}>
          <span className={styles.cardEn}>{en}</span>
          <span className={styles.cardJa}>{ja}</span>
        </span>
      ) : null}
    </>
  );
}

/** Card variant for lists: photo (or typographic mark) + place name; facts go in children. */
export function LocationCard({ en, ja, photo, photoAlt, href, children }: LocationVisual & { href: string; children?: ReactNode }) {
  const visual: LocationVisual = { en, ja, photo, photoAlt };
  return (
    <a className={styles.card} href={href}>
      <LocationVisualBlock {...visual} />
      {children}
    </a>
  );
}
