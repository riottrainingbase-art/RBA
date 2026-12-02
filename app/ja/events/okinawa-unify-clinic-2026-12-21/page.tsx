import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

// Release gate: do not change to open until the co-host has agreed to settlement
// and cancellation terms and the registration/payment flow has been verified.
const event = {
  date: "2026年12月21日（月）",
  time: "18:30〜20:30",
  venue: "久志体育館",
  age: "小学4年生〜中学3年生・男女",
  capacity: 30,
  price: 3300,
  inquiryUrl: "https://form.jotform.com/263343989576072",
} as const;

export const metadata: Metadata = {
  title: "沖縄バスケットボールクリニック｜12月21日｜RBA × UNIFY OKINAWA",
  description: "久志体育館で開催を準備中の育成クリニック。開催概要と参加希望登録のご案内。",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>RIOT BASKETBALL ACADEMY × UNIFY OKINAWA</p>
            <h1>ゲームの中で、<br />使える力を。</h1>
            <p className={styles.lead}>沖縄バスケットボールクリニック<br />{event.date}　{event.time}</p>
            <p>認知・判断・実行をつなぐ120分。年齢や経験に応じた課題で、自分で考え、仲間とプレーする力を育てます。</p>
            <a className={styles.button} href="#entry">参加希望登録について</a>
          </div>
          <aside className={styles.panel}>
            <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy 公式ロゴ" width={76} height={117} />
            <p className={styles.kicker}>募集準備中</p>
            <p className={styles.price}>{event.price.toLocaleString("ja-JP")}<small>円（税込・予定）</small></p>
            <p>{event.venue}<br />定員{event.capacity}名（予定）</p>
            <p>正式募集・事前決済は最終条件を確認してから開始します。</p>
          </aside>
        </section>
        <section className={styles.section}>
          <h2>開催概要</h2>
          <dl className={styles.facts}>
            {[["開催日", event.date], ["指導時間", event.time], ["会場", event.venue], ["対象", event.age], ["募集人数", String(event.capacity)+"名（予定）"], ["参加費", event.price.toLocaleString("ja-JP")+"円（税込・予定）"], ["保護者", "見学可（施設の規定に従います）"], ["指導", "RBA代表 西尾優人"]].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>
        <section className={styles.section}>
          <h2>クリニックで学ぶこと</h2>
          <div className={styles.grid}>
            <article><h3>01 / 認知・判断</h3><p>相手や味方の位置を見て、プレーを選ぶ。</p></article>
            <article><h3>02 / 技術と攻防</h3><p>1対1、スペーシング、ボールを持たない場面の動きを学ぶ。</p></article>
            <article><h3>03 / 少人数ゲーム</h3><p>練習した技術をゲームで試し、振り返りにつなげる。</p></article>
          </div>
        </section>
        <section className={styles.section} id="entry">
          <h2>参加希望登録（無料）</h2>
          <p>現在のフォームは参加希望の登録専用です。送信だけで参加枠の確保・正式申込・決済が完了することはありません。共催条件、取消・返金条件、受付と安全管理の詳細が確定した後、正式なお申し込み方法をご案内します。</p>
          <p>既に登録された方は、同じ内容を再送信する必要はありません。</p>
          <a className={styles.button} href={event.inquiryUrl} target="_blank" rel="noopener noreferrer">参加希望を登録する（無料）</a>
          <p className={styles.note}>正式受付の開始まではお支払い不要です。</p>
          <p><a href="/ja/cancellation">共通キャンセル規定</a> ・ <a href="/ja/privacy">プライバシーポリシー</a> ・ <a href="/ja/legal">特定商取引法に基づく表記</a></p>
        </section>
      </main>
    </SiteFrame>
  );
}
