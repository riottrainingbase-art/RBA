import Link from "next/link";
import styles from "./saga-winter-report.module.css";

const slug = "saga-winter-clinic-2026-report";
const photos = ["IMG_7008","IMG_7009","IMG_7010","IMG_7013"] as const;
const photo = (name: string) => "/images/journal/saga-winter-2026/" + name + ".webp";
const note = "https://note.com/rba_official/n/n8d731b776bf3";

export function SagaWinterReport({locale="ja"}:{locale?:"ja"|"en"}) {
  const ja=locale==="ja";
  return <section className={styles.report} aria-label={ja?"佐賀クリニック開催報告":"Saga clinic report"}>
    <img className={styles.cover} src={photo(photos[0])} width={900} height={1200} alt={ja?"佐賀WINTER CLINIC 2026の集合写真・361°優秀賞ボード":"Saga Winter Clinic 2026 group photo with the 361° award sign"} loading="lazy"/>
    <div className={styles.copy}>
      <p className={styles.date}><time dateTime="2026-12-28">2026.12.28</time> – <time dateTime="2026-12-29">29</time> / SAGA</p>
      <h2>{ja?"佐賀WINTER CLINIC 2026":"Saga Winter Clinic 2026"}</h2>
      <p>{ja?"ご参加いただいた選手・保護者・関係者の皆さま、ありがとうございました。そして361°様、ご協賛ありがとうございました！":"Thank you to all the players, families and organisers — and to 361° for sponsoring this clinic."}</p>
      <div className={styles.links}><Link href={(ja?"/ja":"")+"/journal/"+slug}>{ja?"開催報告・写真を見る":"Read the report & view photos"} →</Link><a href={note} target="_blank" rel="noreferrer">note ↗</a></div>
    </div>
  </section>;
}

export function SagaWinterGallery({locale}:{locale:string}) {
  const ja=locale==="ja";
  return <section className={"section-pad "+styles.gallery} aria-label={ja?"開催写真":"Event photos"}>
    <h2>{ja?"佐賀クリニックの開催写真":"Scenes from the Saga clinic"}</h2>
    <div className={styles.photos}>{photos.map((name,i)=><figure key={name}><img src={photo(name)} width={900} height={1200} alt={ja?`佐賀WINTER CLINIC 2026 開催写真 ${i+1}`:`Saga Winter Clinic 2026 photo ${i+1}`} loading="lazy"/></figure>)}</div>
    <p><a href={note} target="_blank" rel="noreferrer">{ja?"noteでも開催報告を読む":"Read the Japanese report on note"} ↗</a></p>
  </section>;
}
