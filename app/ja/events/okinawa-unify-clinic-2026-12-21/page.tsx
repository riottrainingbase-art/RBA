import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

// Payment links are issued only after individual application review.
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
  description: "WABCの公開コーチ教育教材を参考にしたRBA独自の現代バスケットボールのファンダメンタル。180分の実践プログラム、久志体育館、参加費4,400円。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/events/okinawa-unify-clinic-2026-12-21" },
};

const schedule = [["17:30〜17:40","10分","導入・動作チェック","安全確認、簡単なゲームで現在の判断と動きを確認。"],["17:40〜18:00","20分","Movement fundamentals","動的ウォームアップ、減速・停止、方向転換、着地、ピボット。"],["18:00〜18:20","20分","Shooting & finishing","バランス、キャッチからのシュート、左右のフィニッシュ、守備に応じた選択。"],["18:20〜18:40","20分","1対1の攻防","クローズアウトを読む、最初の一歩、緩急、守備の間合いとリカバリー。"],["18:40〜18:50","10分","休憩・給水","体調確認と前半の振り返り。"],["18:50〜19:15","25分","Passing & off-ball movement","パスの判断、パス後のカット、スペーシング、空いた場所を埋める動き。"],["19:15〜19:35","20分","2対1・2対2","数的優位を活かす判断、ヘルプへの対応、守備の連携。"],["19:35〜19:45","10分","休憩・給水","疲労・体調を確認し、後半の課題を共有。"],["19:45〜20:10","25分","3対3","ボールを持つ・持たない両方の判断、マンツーマンの守備、攻守の切り替え。"],["20:10〜20:25","15分","Transfer game","3対3または4対4で条件を緩め、学んだ技術を自由なゲームで試す。"],["20:25〜20:30","5分","振り返り","整理運動、自分で気づいたこと、次の練習で試す課題を確認。"]] as const;

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <article className={styles.page}>
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>RIOT BASKETBALL ACADEMY × UNIFY OKINAWA</p>
            <h1>現代バスケットボールの<br />ファンダメンタル。</h1>
            <p className={styles.lead}>沖縄バスケットボールクリニック<br />{event.date}　{event.time}</p>
            <p>MODERN BASKETBALL FUNDAMENTALS｜WABCの公開コーチ教育教材を参考に、身体操作・個人技術・判断・チームプレーをゲームにつなげる180分。RBA独自の育成クリニックです。</p>
            <a className={styles.button} href="#entry">参加を申し込む</a>
          </div>
          <aside className={styles.panel}>
            <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy 公式ロゴ" width={76} height={117} />
            <p className={styles.kicker}>参加申込受付中</p>
            <p className={styles.price}>{event.price.toLocaleString("ja-JP")}<small>円（税込）</small></p>
            <p>{event.venue}<br />定員{event.capacity}名</p>
            <p>申込内容・残席・保護者同意の確認後に個別決済をご案内します。</p>
          </aside>
        </section>
        <section className={styles.section}>
          <h2>開催概要</h2>
          <dl className={styles.facts}>
            {[["開催日", event.date], ["指導時間", event.time+"（3時間）"], ["会場", event.venue], ["所在地", "沖縄県名護市久志200（共催者回答）"], ["駐車場", "約20台・乗り合わせにご協力ください"], ["対象", event.age], ["募集人数", String(event.capacity)+"名"], ["参加費", event.price.toLocaleString("ja-JP")+"円（税込）"], ["保護者", "見学可（施設の規定に従います）"], ["指導", "RBA代表 西尾優人"]].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>
        <section className={styles.section}>
          <p className={styles.kicker}>MODERN BASKETBALL FUNDAMENTALS</p>
          <h2>技術を、ゲームで使える力へ。</h2>
          <p>身体を操作する力、ボールを扱う力、相手と味方を見て判断する力を切り離さずに育てます。短い技術練習と守備のいる課題、少人数ゲームを行き来しながら、選手自身がプレーの意味を理解することを目指します。</p>
          <div className={styles.grid}>
            <article><h3>01 / Movement</h3><p>加速・減速、停止、方向転換、バランス、ピボットと着地。</p></article>
            <article><h3>02 / Individual skills</h3><p>キャッチ、シュート、フィニッシュ、目的のあるドリブル、1対1の攻守。</p></article>
            <article><h3>03 / Decision & team play</h3><p>パス、カット、スペーシング、数的優位、少人数ゲームでの判断。</p></article>
          </div>
          <p className={styles.note}>参考：FIBA / WABC Mini-Basketball Coaches Manual（習熟度に応じた指導、ゲームを通じた学習、少人数ゲーム）、WABC Level 1。<a href="https://about.fiba.basketball/en/wabc-documents" target="_blank" rel="noopener noreferrer">公式教材を見る ↗</a> 本イベントはWABC公式認定講習ではありません。</p>
        </section>
        <section className={styles.section} id="schedule">
          <p className={styles.kicker}>180-MINUTE PROGRAMME</p>
          <h2>当日の詳細スケジュール</h2>
          <p>受付・準備17:00〜17:25（目安）／指導17:30〜20:30／撤収21:00まで。休憩・給水・振り返りを含む180分です。</p>
          <ol className={styles.timeline}>{schedule.map(([time,duration,title,description])=><li key={time}><div className={styles.slot}><strong>{time}</strong><span>{duration}</span></div><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
          <p className={styles.note}>安全・体調・参加者の習熟度・使用できるゴールやスタッフ体制に応じて課題や運動量を調整します。給水は指定休憩以外も可能です。</p>
        </section>
        <section className={styles.section}>
          <h2>小学生・中学生それぞれに合った課題</h2>
          <div className={styles.grid}>
            <article><h3>小学生</h3><p>扱いやすい距離・速度から始め、成功経験と幅広い役割を重視。ボール・ゴールの条件は発達段階と会場設備に合わせます。</p></article>
            <article><h3>中学生</h3><p>守備の圧力、時間・空間の制約、連続した攻守の判断へ発展。体格・経験に応じて対戦相手を調整します。</p></article>
            <article><h3>全員が学ぶ</h3><p>固定ポジションを作らず、攻撃・守備を交代。少人数ゲームと短い説明で参加機会を確保します。</p></article>
          </div>
          <h3>持ち物</h3><p>体育館シューズ、運動着、飲み物、タオル、普段使用するボール（持参可能な場合）。体調やけがについては事前にご相談ください。</p>
        </section>
        <section className={styles.section} id="entry">
          <h2>参加申込受付中</h2>
          <p>選手1名につき1件、保護者の方がお申し込みください。フォーム送信だけでは参加確定・枠確保・支払いにはなりません。申込内容・残席・保護者同意・受入条件を確認し、RBAから申込確認番号と個別決済ページをご案内します。決済照合後に参加案内をお送りします。</p>
          <p>既に登録された方は、同じ内容を再送信する必要はありません。</p>
          <a className={styles.button} href={event.registrationUrl}>参加申込フォームへ</a>
          <p className={styles.note}>正式条件に同意いただけない場合は請求しません。個別案内が届くまではお支払い不要です。すでにお支払い済みの場合は再決済不要です。主催者都合・不可抗力による開催前の中止は全額返金、開始後の一部中止は未提供分返金。参加者都合の取消は下記規定に従い、事前に個別取消料を提示しない場合は取消料をいただきません。</p>
          <p><a href="/ja/cancellation">共通キャンセル規定</a> ・ <a href="/ja/privacy">プライバシーポリシー</a> ・ <a href="/ja/legal">特定商取引法に基づく表記</a></p>
        </section>
      </article>
    </SiteFrame>
  );
}
