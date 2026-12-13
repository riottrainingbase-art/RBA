import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const path = "/ja/events/kagoshima-clinic-2026-11-29";
const title = "11/29 BASTET × RBA 鹿児島クリニック｜錦江湾高校体育館";
const description = "2026年11月29日（日）、錦江湾高校体育館で開催。小・中・高校生（男女）対象。午前9:30〜12:00／午後13:00〜15:30。通し4,000円・1部のみ3,000円。新規受付は終了しました。お支払い済みの方は、そのままお越しください。";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: `https://riotbasketballacademy.com${path}` },
  openGraph: { title, description, url: `https://riotbasketballacademy.com${path}`, images: [{ url: "/events/kagoshima-20261129/01.png", width: 1254, height: 1254, alt: "BASTET × RBA 鹿児島クリニック開催案内" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/events/kagoshima-20261129/01.png"] },
};

export default function Page() {
  return <SiteFrame locale="ja"><div className={styles.page}>
    <section className={styles.hero}>
      <div>
        <a className={styles.back} href="/ja/schedule">← クリニック・イベント日程</a>
        <p className={styles.label}>BASTET × RBA / KAGOSHIMA</p>
        <h1>鹿児島で、<br/>次の一歩を。</h1><p className={styles.notice}>2026年11月29日の受付は終了しました。</p>
        <p className={styles.lead}>BASTET CLINIC<br/><strong>2026年11月29日（日）</strong><br/>錦江湾高校体育館（鹿児島市）</p>
        <p>BASTETとRBAによる鹿児島クリニックの記録です。小学生から高校生まで、男女を対象とした当日の日程・参加条件を記録として掲載しています。</p>
        <a className={styles.primary} href="#entry">受付終了・お問い合わせ ↓</a>
      </div>
    </section>

    <div className={styles.localBand}>
      <div><p>BASTET × RBA IN KAGOSHIMA</p><strong>鹿児島から、次の一歩を。</strong><span>2026.11.29 SUN ／ 錦江湾高校体育館</span></div>
      <svg className={styles.landscape} viewBox="0 0 620 180" aria-hidden="true" focusable="false"><path d="M0 134L74 129L123 113L165 102L206 74L244 69L267 42L294 51L318 44L350 76L386 82L430 110L487 121L543 130L620 134" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/><path d="M261 29Q249 8 268 1M282 30Q301 15 289 0" fill="none" stroke="currentColor" strokeWidth="2" opacity=".45"/><path d="M0 149Q78 139 155 149T310 149T465 149T620 149M0 166Q78 156 155 166T310 166T465 166T620 166" fill="none" stroke="currentColor" strokeWidth="2" opacity=".65"/></svg>
    </div>

    <section className={styles.section} aria-labelledby="overview">
      <p className={styles.label}>INFORMATION</p><h2 id="overview">開催概要</h2>
      <dl className={styles.facts}>
        <div><dt>開催日</dt><dd>2026年11月29日（日）</dd></div>
        <div><dt>会場</dt><dd>錦江湾高校体育館（鹿児島市）</dd></div>
        <div><dt>対象</dt><dd>小学生・中学生・高校生（男女）</dd></div>
        <div><dt>午前の部</dt><dd>9:30〜12:00</dd></div>
        <div><dt>午後の部</dt><dd>13:00〜15:30</dd></div>
        <div><dt>参加費</dt><dd>午前・午後通し <strong>4,000円</strong><br/>午前または午後のみ <strong>3,000円</strong></dd></div>
      </dl>
      <p>午前・午後ともに2時間30分。途中に休憩を挟みながら進めます。</p>
    </section>

    <section className={styles.section} id="entry" aria-labelledby="application">
      <p className={styles.label}>ARCHIVE / SUPPORT</p><h2 id="application">受付終了・お問い合わせ</h2>
      
      <p className={styles.notice}>新規受付は終了しました。入金・参加に関する確認はRBAへお問い合わせください。</p>
      <div className={styles.checklist}><h3>キャンセル・変更について</h3><ul><li>11月21日まで：参加費の100％を返金</li><li>11月22日〜25日：参加費の50％を返金</li><li>11月26日〜当日：原則返金なし</li></ul><p className={styles.small}>RBAがキャンセルのご連絡を受け取った日（日本時間）を基準に返金額を計算します。決済事業者から返還されない手数料や、すでに発生した返金できない実費を差し引く場合があります。RBAの都合で中止する場合は、参加費を全額返金します。詳細は<a href="/ja/policies">参加規約・キャンセル方針</a>をご確認ください。</p><p>変更・キャンセル、お支払いについてのお問い合わせ：<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a>。参加者のお名前と、午前・午後・両方のいずれに申し込んだかをお知らせください。お支払いが完了したか分からない場合は、再度お支払いをせずにお問い合わせください。</p></div>
      
    </section>
    <p className={styles.bottom}><a href="/ja/schedule">← ほかのクリニック・イベントを見る</a></p>
  </div></SiteFrame>;
}
