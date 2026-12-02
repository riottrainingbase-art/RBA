import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

// Release gate: do not change to open until the co-host has agreed to settlement
// and cancellation terms and the registration/payment flow has been verified.
const event = {
  date: "2026年12月21日（月）",
  time: "17:30〜20:30",
  venue: "久志体育館",
  age: "小学4年生〜中学3年生・男女",
  capacity: 30,
  price: 4400,
  registrationUrl: "https://form.jotform.com/263343989576072",
} as const;

export const metadata: Metadata = {
  title: "沖縄バスケットボールクリニック｜12月21日｜RBA × UNIFY OKINAWA",
  description: "久志体育館で開催する育成クリニック。開催概要・参加申込のご案内。",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <article className={styles.page}>
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>RIOT BASKETBALL ACADEMY × UNIFY OKINAWA</p>
            <h1>ゲームの中で、<br />使える力を。</h1>
            <p className={styles.lead}>沖縄バスケットボールクリニック<br />{event.date}　{event.time}（予定）</p>
            <p>認知・判断・実行をつなぐ180分。年齢や経験に応じた課題で、自分で考え、仲間とプレーする力を育てます。</p>
            <a className={styles.button} href="#entry">参加を申し込む</a>
          </div>
          <aside className={styles.panel}>
            <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy 公式ロゴ" width={76} height={117} />
            <p className={styles.kicker}>参加申込受付中</p>
            <p className={styles.price}>{event.price.toLocaleString("ja-JP")}<small>円（税込・予定）</small></p>
            <p>{event.venue}<br />定員{event.capacity}名</p>
            <p>新料金・時間は共催者と最終確認中です。正式条件・残席確認後に個別決済をご案内します。</p>
          </aside>
        </section>
        <section className={styles.section}>
          <h2>開催概要</h2>
          <dl className={styles.facts}>
            {[["開催日", event.date], ["指導時間", event.time+"（3時間・予定）"], ["会場", event.venue], ["所在地", "沖縄県名護市久志200（共催者回答）"], ["駐車場", "約20台・乗り合わせにご協力ください"], ["対象", event.age], ["募集人数", String(event.capacity)+"名"], ["参加費", event.price.toLocaleString("ja-JP")+"円（税込・予定）"], ["保護者", "見学可（施設の規定に従います）"], ["指導", "RBA代表 西尾優人"]].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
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
          <h2>参加申込受付中</h2>
          <p>選手1名につき1件、保護者の方がお申し込みください。フォーム送信だけでは参加確定・枠確保・支払いにはなりません。新料金・開催時間について共催者との最終確認を行い、申込内容・残席・保護者同意・受入条件を確認し、RBAから申込確認番号と個別決済ページをご案内します。決済照合後に参加案内をお送りします。</p>
          <p>既に登録された方は、同じ内容を再送信する必要はありません。</p>
          <a className={styles.button} href={event.registrationUrl}>参加申込フォームへ</a>
          <p className={styles.note}>正式条件に同意いただけない場合は請求しません。個別案内が届くまではお支払い不要です。すでにお支払い済みの場合は再決済不要です。主催者都合・不可抗力による開催前の中止は全額返金、開始後の一部中止は未提供分返金。参加者都合の取消は下記規定に従い、事前に個別取消料を提示しない場合は取消料をいただきません。</p>
          <p><a href="/ja/cancellation">共通キャンセル規定</a> ・ <a href="/ja/privacy">プライバシーポリシー</a> ・ <a href="/ja/legal">特定商取引法に基づく表記</a></p>
        </section>
      </article>
    </SiteFrame>
  );
}
