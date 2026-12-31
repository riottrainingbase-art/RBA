import type { Metadata } from "next";
import Link from "next/link";
import { RTBCommerceFrame } from "../commerce-frame";
import styles from "../commerce.module.css";

export const metadata: Metadata = {
  title: { absolute: "ご予約の取り方｜RIOT TRAINING BASE" },
  alternates: {
    canonical: "https://riotbasketballacademy.com/ja/rtb/booking-guide",
    languages: {
      ja: "https://riotbasketballacademy.com/ja/rtb/booking-guide",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/rtb/booking-guide",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/rtb/booking-guide",
    },
  },
};

const steps = [
  { no: "STEP 1", title: "希望を送る", text: "お名前、ご希望のサービス、ご希望の日時（2〜3つあると調整がスムーズです）、目的や身体で気になっていることをお送りください。スタッフ対応の目安は水曜・金曜の夜、日曜の10:00以降です。その他の曜日・時間も、担当者の空き状況に応じて個別に調整します。" },
  { no: "STEP 2", title: "RTBからご案内が届きます", text: "日時・担当者・料金の総額を確認し、公式LINEまたはメールでご連絡します。内容をご確認ください。分からない点は遠慮なくご質問ください。" },
  { no: "STEP 3", title: "予約の確定", text: "RTBからの確定のご連絡をもって、予約が成立します。フォーム送信やLINE送信だけでは、予約・契約・課金は成立しません。" },
  { no: "STEP 4", title: "お支払い（有料サービスの場合）", text: "確定後、ご案内する方法で事前にお支払いください。お支払い方法はサービスごとにご案内します。" },
  { no: "STEP 5", title: "当日", text: "開始時刻の少し前に、RTB（仙台市若林区大和町4-23-33）へお越しください。服装は動きやすい服装で、室内シューズ・タオル・飲み物をご持参ください。お車でお越しの方は、事前にご相談ください。" },
] as const;

const faqs = [
  { q: "予約なしで見学できますか？", a: "見学・無料相談（INTRO 15）も予約制です。公式LINEまたは申込フォームから希望日時をお送りください。" },
  { q: "当日でも予約できますか？", a: "空き状況によります。まずは公式LINEでご相談ください。" },
  { q: "支払いは何が使えますか？", a: "サービスごとに、予約確定後に個別にご案内します。フォーム送信の時点では課金されません。" },
  { q: "子どもと一緒に相談できますか？", a: "はい。未成年の方の申込・契約は、保護者の方が内容をご確認ください。" },
  { q: "初めてで何を選べばいいか分かりません。", a: "無料相談（INTRO 15）または公式LINEでご相談ください。目的に合うサービスをご案内します。" },
] as const;

export default function BookingGuide() {
  return (
    <RTBCommerceFrame>
      <header className={styles.hero}>
        <p className={styles.kicker}>HOW TO BOOK / SENDAI</p>
        <h1>ご予約の取り方</h1>
        <p>Riot Training Base（RTB・仙台市若林区）は、完全予約制です。初めての方も、一般のパーソナルトレーニングの方も、選手・保護者の方も、予約の流れは同じです。分からない点は、公式LINEでいつでもご相談ください。</p>
      </header>
      <section className={styles.section}>
        <h2>予約方法は2つあります</h2>
        <div className={styles.rows}>
          <article className={styles.row}>
            <div>
              <p className={styles.kicker}>A / 公式LINE</p>
              <h3>公式LINEから（おすすめ）</h3>
              <p>スマートフォンで公式LINEを友だち追加し、トークで希望をお送りください。日程の相談や質問も、そのままLINEでできます。カード番号や詳細な医療情報はLINEに送らないでください。</p>
            </div>
            <div className={styles.action}>
              <a className={styles.button} href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer">公式LINEで予約・相談する ↗</a>
            </div>
          </article>
          <article className={styles.row}>
            <div>
              <p className={styles.kicker}>B / 申込フォーム</p>
              <h3>申込フォームから</h3>
              <p>サービスごとの申込フォームから、希望日時をお送りください。目的に合うサービスが分からない場合は、料金・指導内容の比較ページもご覧ください。</p>
            </div>
            <div className={styles.action}>
              <Link className={styles.button} href="/ja/rtb/reserve">サービスと申込フォームを見る ↗</Link>
            </div>
          </article>
        </div>
        <h2>参加までの流れ</h2>
        <div className={styles.rows}>
          {steps.map((s) => (
            <article className={styles.row} key={s.no}>
              <div>
                <p className={styles.kicker}>{s.no}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
        <aside className={styles.notice}>
          <h3>変更・キャンセルについて</h3>
          <p>日程の変更やキャンセルは、分かった時点で早めに公式LINEまたはメールでご連絡ください。キャンセルの条件は、予約確定時にご案内する内容と、ご利用条件をご確認ください。</p>
          <p><Link href="/ja/rtb/terms">ご利用条件を見る ↗</Link></p>
        </aside>
        <h2>よくある質問</h2>
        <div className={styles.rows}>
          {faqs.map((f) => (
            <article className={styles.row} key={f.q}>
              <div>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            </article>
          ))}
        </div>
        <aside className={styles.notice}>
          <h3>迷ったら、まず相談してください</h3>
          <p>無料相談（INTRO 15）は約15分・無料です。施設の見学と運動目的の相談ができます（トレーニングや身体評価は含みません）。</p>
          <div className={styles.inline}>
            <a href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer">公式LINEで相談する ↗</a>
            <Link href="/ja/rtb/reserve">サービス・申込先を見る ↗</Link>
            <Link href="/ja/rtb/pricing">料金・指導内容を比較する ↗</Link>
          </div>
        </aside>
      </section>
    </RTBCommerceFrame>
  );
}
