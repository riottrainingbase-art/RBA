import { registrationRequestTime } from "@/lib/rba-registration-directory";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "岩手・宮古クリニック｜現代バスケットボールのファンダメンタル",
  description: "2027年1月23日、田老公民館で小5〜中3がスペーシングと状況判断を学び、年代別3対3で実践。各部25名、単発3,850円、全通し11,550円（税込）。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/events/miyako-clinic-2027" }
};
const slots = [
  {
    "label": "全通し",
    "price": "11,550",
    "capacity": 20,
    "time": "10:00〜17:00",
    "grades": "小学5年生〜中学3年生",
    "start": "2027-01-23T10:00:00+09:00",
    "focus": "スペーシング、ドライブとパスの判断、年代別3対3までを一日で体験。第1・2部は学年をまたいで練習します。昼食をご用意ください。",
    "href": "https://book.stripe.com/3cIfZj8ij9zC0IleAL7EQ3p"
  },
  {
    "time": "10:00〜12:00",
    "grades": "小学5・6年生",
    "focus": "スペーシング｜味方のドライブを妨げず、パスを受けられる場所へ動こう。",
    "href": "https://book.stripe.com/4gM3cx0PReTWbmZ64f7EQ3o",
    "start": "2027-01-23T10:00:00+09:00",
    "label": "第1部",
    "price": "3,850",
    "capacity": 5
  },
  {
    "time": "12:30〜14:30",
    "grades": "中学1〜3年生",
    "focus": "ドライブとパス｜ゴールへの道が空けば攻める。守備が寄ったら、誰が空いたかを見つけよう。",
    "href": "https://book.stripe.com/9B66oJeGHcLO8aN9gr7EQ3q",
    "start": "2027-01-23T12:30:00+09:00",
    "label": "第2部",
    "price": "3,850",
    "capacity": 5
  },
  {
    "time": "15:00〜17:00",
    "grades": "小学5年生〜中学3年生",
    "focus": "年代別3対3｜パスを出した後、どこへ動けばもう一度チャンスをつくれるか、ゲームで試そう。",
    "href": "https://book.stripe.com/4gM7sN7ef13676J2S37EQ3r",
    "start": "2027-01-23T15:00:00+09:00",
    "label": "第3部",
    "price": "3,850",
    "capacity": 5
  }
] as const;
export default function Page(){
  const now = registrationRequestTime();
  const open = slots.some(s => now < Date.parse(s.start));
  return <SiteFrame locale="ja" languagePage="schedule">
    <article className={styles.wrap}>
      <header className={styles.hero}>
        <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={48} height={67} />
        <p>2027.01.23 SAT　岩手・宮古クリニック</p>
        <h1>現代バスケットボールの<br/>ファンダメンタル</h1>
        <strong>技術を、ゲームで使える力へ。</strong>
      </header>
      <figure style={{margin:"22px 0 0"}}>
        <Image src="/images/journal/saga-winter-2026/IMG_7010.webp" alt="過去のクリニックでの集合写真" width={900} height={1200} style={{width:"100%",maxWidth:345,height:"auto",display:"block"}}/>
        <figcaption style={{fontSize:12,marginTop:8}}>過去のクリニックの様子</figcaption>
      </figure>
      <div className={styles.lead}>
        <b>味方がドライブした。あなたなら、どこへ動く？</b>
        <p>ゴールへ向かう味方のために、攻めるスペースを空ける。自分を守る相手がボールに寄ったら、パスが通る位置へ動く。ボールを持つ側と受ける側の両方を経験しながら、守備の動きに合わせて次のプレーを選びます。</p>
        <b>WABC公開教材を参考にしたRBA独自プログラム</b>
      </div>
      <section id="entry" className={styles.entry} aria-labelledby="choose">
        <p><b>2027年1月23日（土）｜田老公民館 体育館</b><br/>岩手県宮古市・各部2時間・各25名</p>
        <h2 id="choose">{open ? "単発または全通しを選ぶ" : "新規受付は終了しました"}</h2>
        <p><b>単発3,850円、全通し11,550円</b>（いずれも1人分・税込）。各部25名の中に全通しの選手も含みます。保護者の方が、当日の学年に合う部を選び、Stripeで登録とカード決済をしてください。別の申込フォームはありません。</p>
        <p className={styles.note}>選手1人につき単発1枠または全通し1枠のみ。全通しは1回の決済で3部すべてに参加できます。すでにお支払い済みの方は追加で決済しないでください。変更やお支払い状況の確認は下記の窓口へご連絡ください。</p>
        <div className={styles.grid}>
          {slots.map((s) => <section key={s.label} className={styles.card}>
            <span>{s.label}　{s.time}</span>
            <h3>{s.grades}</h3>
            <p>{s.focus}</p><p><b>{s.price}円（税込）</b>　初期枠{s.capacity}名</p>
            {now < Date.parse(s.start) ?
              <a href={s.href} aria-label={`${s.label} ${s.grades} ${s.price}円で申込・決済へ`}>{s.label}　申込・決済へ →</a> :
              <strong>受付終了</strong>}
          </section>)}
        </div>
        <p>表示人数は残席数ではありません。受付状況は決済画面でご確認ください。決済と登録内容をRBAが確認後、参加案内をメールでお送りします。</p>
        {open && <aside className={styles.wait}>
          <h3>ご希望の枠が満員の場合</h3>
          <p>別の枠を購入せず、保護者の方が「その他」を選び、本文に「1/23 宮古・空き待ち」、学年、希望の部（または全通し）、代わりに参加できる部があればその番号をお書きください。空き待ちは無料です。受付だけで参加は確定しません。</p>
          <a href="https://form.jotform.com/262590542634055">空き待ちを相談する（支払いなし） →</a>
        </aside>}
      </section>
      <section className={styles.info}>
        <h2>保護者の方へ</h2>
        <p>体育館には暖房がありません。休憩中の上着、着替え、室内シューズ、飲み物をお持ちください。写真・動画の公開に関する同意は別途任意です。</p>
        <p>参加者都合のキャンセルは、開催日の8日以上前は全額返金、7〜4日前は50%返金、3日前〜当日は原則として返金いたしません。主催者都合や不可抗力による開催前の全中止は全額、開始後の一部中止は未提供分を返金します。</p>
        <nav aria-label="お申し込み前に"><a href="/ja/policies">参加規約・安全</a>　<a href="/ja/cancellation">キャンセル・返金</a>　<a href="/ja/privacy">個人情報の取扱い</a>　<a href="/ja/legal">特定商取引法に基づく表記</a></nav>
        <p>お問い合わせ　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
        <strong>育成に、品格を。可能性に、自由を。</strong><br/>MORE THAN BASKETBALL.
      </section>
    </article>
  </SiteFrame>;
}
