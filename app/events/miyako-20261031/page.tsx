import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import styles from "./miyako.module.css";

export const metadata: Metadata = {
  title: "10/31 宮古 RBA 1DAY CLINIC｜過去の開催案内（受付終了）",
  description: "2026年10月31日（土）岩手県宮古市・千徳地区体育館。小学5年生〜中学3年生対象、定員30名。2026年10月31日付の開催案内です。新規受付は終了しています。",
  alternates: { canonical: "https://riotbasketballacademy.com/events/miyako-20261031" },
  openGraph: {
    title: "宮古で、バスケが変わる。｜RBA 1DAY CLINIC",
    description: "10月31日（土）10:00〜17:00／千徳地区体育館／小学5年〜中学3年／定員30名",
    url: "https://riotbasketballacademy.com/events/miyako-20261031",
    type: "website",
  },
};

export default function MiyakoClinicPage() {
  return <SiteFrame locale="ja" compact>
    <div className={styles.page} lang="ja">
      <section className={styles.hero} aria-labelledby="miyako-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>RIOT BASKETBALL ACADEMY × BiiLDact / IWATE, MIYAKO</p>
          <h1 id="miyako-title" className={styles.title}>宮古で、<br/>バスケが<br/>変わる。</h1>
          <p className={styles.english}>RBA 1DAY CLINIC<br/>IN MIYAKO</p>
          <div className={styles.heroMeta}>
            <div><strong>2026.10.31［土］</strong><span>10:00〜17:00 ／ 受付9:30〜</span></div>
            <div><strong>千徳地区体育館</strong><span>岩手県宮古市</span></div>
          </div>
          <p className={styles.summary}>開催時の対象：小学5・6年生〜中学3年生 ／ 定員30名<br/>練習で身につけた技術を、試合の判断につなげる一日。</p>
          <div className={styles.actions}>
            <a className={styles.button} href="/ja/opportunities">現在の開催予定を見る →</a>
            <a className={`${styles.button} ${styles.outline}`} href="#miyako-details">開催概要を見る ↓</a>
          </div>
          <p className={styles.note}>過去の開催案内です。新規受付・決済は終了しました。</p>
        </div>
      </section>

      <div className={`${styles.body} ${styles.wrap}`}>
        <section id="miyako-details" aria-labelledby="miyako-details-title">
          <p className={styles.sectionLabel}>EVENT INFORMATION</p>
          <h2 id="miyako-details-title" className={styles.sectionTitle}>一日を、次の試合につなげる。</h2>
          <div className={styles.grid}>
            <div className={styles.card}><span className={styles.cardLabel}>DATE & TIME</span><h3 className={styles.cardTitle}>10月31日（土）</h3><p className={styles.cardBody}>10:00〜17:00<br/>受付開始 9:30</p></div>
            <div className={styles.card}><span className={styles.cardLabel}>VENUE</span><h3 className={styles.cardTitle}>千徳地区体育館</h3><p className={styles.cardBody}>岩手県宮古市<br/>開催当時の会場情報。</p></div>
            <div className={styles.card}><span className={styles.cardLabel}>PLAYERS</span><h3 className={styles.cardTitle}>小学5年〜中学3年</h3><p className={styles.cardBody}>開催時の定員30名<br/>新規受付終了</p></div>
          </div>
        </section>
        <section className={styles.block} aria-labelledby="miyako-training-title">
          <p className={styles.sectionLabel}>ON COURT</p>
          <h2 id="miyako-training-title" className={styles.sectionTitle}>見る。選ぶ。実行する。</h2>
          <p className={styles.copy}>1対1・2対2・3対3を通して、相手と味方の動きを読み、プレーを選び、試合で使う力を磨きます。決まった形を繰り返すだけでなく、状況に応じた判断を大切にします。内容は当日の状況により調整する場合があります。</p>
        </section>
        <section className={styles.block} aria-labelledby="miyako-apply-title">
          <p className={styles.sectionLabel}>NEXT OPPORTUNITY</p>
          <h2 id="miyako-apply-title" className={styles.sectionTitle}>2026年10月31日の新規受付は終了しました。</h2>
          <p className={styles.copy}>次回の開催・参加条件は最新の公式案内をご確認ください。</p>
          <a className={`${styles.button} ${styles.finalButton}`} href="/ja/network/biildact">宮古の地域育成連携を見る →</a>
        </section>
        <section className={styles.block} aria-labelledby="miyako-contact-title">
          <h2 id="miyako-contact-title" className={styles.sectionTitle}>お問い合わせ</h2>
          <p className={styles.copy}>Riot Basketball Academy：<a className={styles.contact} href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
          <p className={styles.small}>現地主催：BiiLDact Basketball Academy。開催当時は現地主催者指定の受付を使用しました。このページ自体では参加者の個人情報を収集しません。</p>
        </section>
      </div>
    </div>
  </SiteFrame>;
}
