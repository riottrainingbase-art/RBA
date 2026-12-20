import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { KyushuContact } from "@/components/kyushu-contact";
import { LocationHeader, locationVisuals } from "@/components/location-header";
import styles from "./page.module.css";
import { sagaWinterDay2 } from "@/lib/saga-winter-2026";

export const metadata: Metadata = {
  title: { absolute: "RBA福岡 始動｜アジアとつながる育成・国際ユースキャンプ・地域連携" },
  description: "福岡をアジアの育成ハブへ。RBAは福岡・佐賀で継続的な育成、国際ユースキャンプ、国際試合、指導者交流を企画します。指導・運営・通訳・会場・企業連携の協力者を募集。まずはご相談ください。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/fukuoka" },
};
const projects = [
  ["国際ユースキャンプ", "海外のオーガナイザーと連携し、国や言葉を越えて一緒に学ぶキャンプを企画します。"],
  ["国際試合・チーム交流", "試合を通じて異なるバスケットボールに触れ、交流が次の挑戦へ続く機会をつくります。"],
  ["日常につながる育成", "クリニックやキャンプの学びを、保護者・指導者と一緒に普段の活動へつなげます。"],
  ["指導者の学びと交流", "国内外の指導者が学び合い、地域の育成環境を共につくる機会を広げます。"],
];
export default function FukuokaPage() {
  return <SiteFrame locale="ja"><article className={styles.page}>
    <LocationHeader {...locationVisuals.fukuoka}/>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>RIOT BASKETBALL ACADEMY / FUKUOKA</p>
      <h1>福岡、始動。</h1><h2>福岡から、アジアの育成をつなぐ。</h2>
      <p>福岡を、アジアとの育成・交流の重点地域に。地域の指導者・保護者・協力者とともに、子どもたちの次の可能性をつくります。</p>
      <div className={styles.actions}><a href="#contact">福岡で一緒に活動する・相談する →</a><a href="/ja/saga">佐賀の活動を見る →</a></div>
    </header>
    <section className={styles.section}><p className={styles.eyebrow}>DECEMBER 27, 2026</p><h2>福岡クリニック｜RBA × Five Stars Academy</h2><p>12月27日（日）19:00〜21:00。福岡のFive Stars Academyとの共催クリニックです。一般募集・参加費・決済については、受付条件が決まり次第、このページでご案内します。</p><div className={styles.actions}><a href="https://www.instagram.com/five_stars_academy/" target="_blank" rel="noopener noreferrer">共催：Five Stars Academy 公式Instagram ↗</a><a href="/ja/schedule">開催カレンダーを見る →</a></div></section><section className={styles.section}><p className={styles.eyebrow}>WINTER CLINIC 2026</p><h2>12月28日・29日 佐賀・福岡 年末クリニック</h2><p>28日（月）開催決定：佐賀市内／9:00〜12:00・13:00〜16:00・17:00〜19:00。対象：小学生・中学生。29日（火）は{ sagaWinterDay2.venue }を確保済み（施設利用枠 { sagaWinterDay2.accessWindow }）。午前9:00〜12:00・午後13:00〜16:00。両日各部25名。全10プランの参加申込を受付中です。申込・お支払い方法は佐賀の公式開催ページでご案内しています。保護者の見学は可能です。福岡からの参加も歓迎します。</p><div className={styles.actions}><a href="/ja/saga#next">両日・2日間の料金と受付状況はこちら →</a></div></section><section className={styles.section}><p className={styles.eyebrow}>FUKUOKA × ASIA</p><h2>国際交流を、一度きりで終わらせない。</h2><div className={styles.grid}>{projects.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><p className={styles.note}>今後の展開として企画する内容です。各イベントの日程・会場・対象・料金・参加条件は、決定後に個別の開催案内でお知らせします。</p></section>
    <section className={styles.section}><p className={styles.eyebrow}>BUILD IT TOGETHER</p><h2>福岡・佐賀で、一緒に活動する仲間を募集。</h2><p>指導者、トレーナー、運営協力者、地域の主催者、通訳、海外交流のサポート、会場をご紹介いただける方、企業・団体の皆さま。役割や企画が決まる前のご相談も歓迎します。</p><p className={styles.note}>関わり方、役割、活動条件は、ご希望や対応できる範囲を伺いながら個別に相談します。</p></section>
    <div id="contact" className={styles.anchor}><KyushuContact region="福岡" /></div>
  </article></SiteFrame>;
}
