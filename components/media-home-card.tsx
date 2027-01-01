import Link from "next/link";
import { MEDIA_BRAND, MEDIA_BRAND_ROMAJI, MEDIA_TAGLINE } from "./ikusei-media";
import styles from "./media-home-card.module.css";

/*
 * Homepage entry to the development media (「育つ現場」, formally decided
 * 2027-01-01 — the single rename point is MEDIA_BRAND in
 * components/ikusei-media.tsx).
 * Navy card mirrors the media's own hero; placed in the "learn / read" zone
 * of the JA homepage, away from the payment paths.
 */
export function MediaHomeCard() {
  return (
    <section className={styles.card} aria-labelledby="home-media-heading">
      <div className={styles.body}>
        <p className={styles.label}>MEDIA / 育成メディア</p>
        <h2 id="home-media-heading" className={styles.title}>
          {MEDIA_BRAND}
          <span className={styles.romaji}>{MEDIA_BRAND_ROMAJI} — YOUTH BASKETBALL DEVELOPMENT MEDIA</span>
        </h2>
        <p className={styles.tagline}>{MEDIA_TAGLINE}</p>
        <p className={styles.text}>
          学校の部活、地域クラブ、Bユース、アカデミー。子どもが育つ現場を横断して記録する、育成専門のメディアです。運営はRBA。運営者と編集方針を公開して運営しています。
        </p>
      </div>
      <div className={styles.actions}>
        <Link className={styles.primary} href="/ja/media">「{MEDIA_BRAND}」を読む</Link>
        <Link className={styles.sub} href="/ja/media/report-2027">創刊特集：育成レポート2027</Link>
        <Link className={styles.sub} href="/ja/media/guide-pathways">保護者向け解説：進路・費用・地域移行・ケガと成長</Link>
        <Link className={styles.sub} href="/ja/media/about">運営者と編集方針</Link>
      </div>
    </section>
  );
}
