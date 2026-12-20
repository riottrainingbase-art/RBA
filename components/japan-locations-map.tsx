import { japanMapPaths } from "./japan-map-paths";
import styles from "./japan-locations-map.module.css";

/**
 * Japan locations figure — RBA's places on one quiet map.
 * The outline is the same prefecture path data as public/network-japan.svg,
 * redrawn in the brand grammar: ivory field, sand fill, gold hairline
 * outline, gold points with a fine black ring, serif letterspaced labels.
 * Schematic by design (概略図) — it explains where RBA works, it does not
 * survey. Marker positions were calibrated against the path geometry.
 */

type Place = {
  en: string;
  ja: string;
  href: string;
  x: number;
  y: number;
  /** label side: "start" = label right of the point, "end" = left */
  side: "start" | "end";
  labelX: number;
  enY: number;
};

const places: Place[] = [
  { en: "SHIZUGAWA", ja: "志津川", href: "/ja/events/shizugawa-united-2027", x: 744, y: 364, side: "start", labelX: 762, enY: 358 },
  { en: "SENDAI", ja: "仙台", href: "/ja/sendai-school", x: 726, y: 394, side: "start", labelX: 744, enY: 398 },
  { en: "AICHI", ja: "愛知", href: "/ja/events/aichi-clinic-2027", x: 600, y: 512, side: "start", labelX: 618, enY: 506 },
  { en: "KOBE", ja: "神戸", href: "/ja/events/kobe-boys-u14-exchange-2027", x: 508, y: 524, side: "end", labelX: 490, enY: 518 },
  { en: "FUKUOKA", ja: "福岡", href: "/ja/fukuoka", x: 345, y: 566, side: "start", labelX: 363, enY: 560 },
  { en: "SAGA", ja: "佐賀", href: "/ja/saga", x: 312, y: 588, side: "end", labelX: 294, enY: 582 },
  { en: "ITOMAN, OKINAWA", ja: "沖縄・糸満", href: "/ja/okinawa", x: 230, y: 858, side: "start", labelX: 248, enY: 852 },
];

export function JapanLocationsMap() {
  return (
    <section className={styles.wrap} aria-labelledby="rba-locations-heading">
      <p className={styles.index}>RBA / LOCATIONS</p>
      <h2 id="rba-locations-heading" className={styles.heading}>活動の場は、各地の体育館。</h2>
      <p className={styles.lead}>仙台を拠点に、各地でクリニックとキャンプを開いています。地図は概略図です。</p>
      <figure className={styles.figure}>
        <svg className={styles.map} viewBox="0 0 1000 1000" role="img" aria-label="RBAの活動地を示す日本地図（仙台・志津川・愛知・神戸・福岡・佐賀・沖縄糸満）">
          <g fill="#e9decd" stroke="#b39a62" strokeWidth="1.1" strokeLinejoin="round">
            {japanMapPaths.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {places.map((p) => (
            <a key={p.en} href={p.href} className={styles.marker}>
              <circle cx={p.x} cy={p.y} r="6" fill="#b39a62" stroke="#121110" strokeWidth="1.4" />
              <text x={p.labelX} y={p.enY} textAnchor={p.side} className={styles.en}>{p.en}</text>
              <text x={p.labelX} y={p.enY + 21} textAnchor={p.side} className={styles.ja}>{p.ja}</text>
            </a>
          ))}
        </svg>
      </figure>
      <span className={styles.rule} aria-hidden="true" />
      <nav className={styles.links} aria-label="活動地のページ">
        {places.map((p) => (
          <a key={p.en} href={p.href}>{p.ja}</a>
        ))}
      </nav>
    </section>
  );
}
