import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "1月23日 岩手・宮古クリニック｜Riot Basketball Academy",
  description: "田老公民館で小学5年生から中学3年生までの育成クリニック。各部18名、選手1名につき1枠、税込3,850円。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/events/miyako-clinic-2027" }
};
const slots = [
  {
    "time": "10:00〜12:00",
    "grades": "小学5・6年生",
    "focus": "ドライブと味方の動きに合わせた位置取り",
    "href": "https://book.stripe.com/3cIcN76ab136fDfcsD7EQ3k",
    "start": "2027-01-23T10:00:00+09:00"
  },
  {
    "time": "12:30〜14:30",
    "grades": "中学1〜3年生",
    "focus": "守備を見て選ぶドライブとパス",
    "href": "https://book.stripe.com/6oU14p6abcLOdv778j7EQ3l",
    "start": "2027-01-23T12:30:00+09:00"
  },
  {
    "time": "15:00〜17:00",
    "grades": "小学5年生〜中学3年生",
    "focus": "年代別3対3",
    "href": "https://book.stripe.com/8x2eVf6ab4fi2Qt2S37EQ3m",
    "start": "2027-01-23T15:00:00+09:00"
  }
] as const;
export default function Page(){
  const now = Date.now();
  const open = slots.some(s => now < Date.parse(s.start));
  return <SiteFrame locale="ja" languagePage="schedule">
    <article className={styles.wrap}>
      <header className={styles.hero}>
        <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={48} height={67} />
        <p>IWATE　/　MIYAKO　　2027.01.23 SAT</p>
        <h1>岩手・宮古<br/>バスケットボール<br/>クリニック</h1>
        <strong>味方が仕掛けた。そのとき、自分はどこへ動く？</strong>
      </header>
      <p className={styles.lead}>パスを受けたいのに、間に相手がいる。そんなとき、一歩ずれるだけで味方から自分が見えることがあります。ドライブを仕掛ける選手と、パスを受ける選手の両方を経験しながら、守り方に合わせてプレーを選んでみましょう。</p>
      <section id="entry" className={styles.entry} aria-labelledby="choose">
        <p><b>2027年1月23日（土）｜田老公民館 体育館</b><br/>岩手県宮古市・各部2時間・各18名</p>
        <h2 id="choose">{open ? "参加する部をひとつ選ぶ" : "新規受付は終了しました"}</h2>
        <p>参加費は<b>1人3,850円（税込）</b>。全3部のうち選手1人1枠です。保護者の方が、当日の学年に合う部を選び、Stripeで登録とカード決済をしてください。別の申込フォームはありません。</p>
        <p className={styles.note}>すでにお支払い済みの方は、別の部を含め再決済しないでください。変更やお支払い状況の確認は下記の窓口へご連絡ください。</p>
        <div className={styles.grid}>
          {slots.map((s,i) => <section key={s.start} className={styles.card}>
            <span>第{i+1}部　{s.time}</span>
            <h3>{s.grades}</h3>
            <p>{s.focus}</p>
            {now < Date.parse(s.start) ?
              <a href={s.href} aria-label={`第${i+1}部 ${s.grades} 3,850円で申込・決済へ`}>第{i+1}部　申込・決済へ →</a> :
              <strong>受付終了</strong>}
          </section>)}
        </div>
        <p>各部の受付状況は決済画面でご確認ください。決済と登録内容をRBAが確認後、参加案内をメールでお送りします。</p>
      </section>
      <section className={styles.info}>
        <h2>保護者の方へ</h2>
        <p>体育館には暖房がありません。休憩中の上着、着替え、室内シューズ、飲み物をお持ちください。写真・動画の公開に関する同意は別途任意です。</p>
        <p>今回、参加者都合の個別取消料は設定していません。主催者都合や不可抗力による開催前の全中止は全額、開始後の一部中止は未提供分を返金します。</p>
        <nav aria-label="お申し込み前に"><a href="/ja/policies">参加規約・安全</a>　<a href="/ja/cancellation">キャンセル・返金</a>　<a href="/ja/privacy">個人情報の取扱い</a>　<a href="/ja/legal">特定商取引法に基づく表記</a></nav>
        <p>お問い合わせ　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
        <strong>育成に、品格を。可能性に、自由を。</strong><br/>MORE THAN BASKETBALL.
      </section>
    </article>
  </SiteFrame>;
}
