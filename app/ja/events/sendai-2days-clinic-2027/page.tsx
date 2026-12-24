import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import styles from "./page.module.css";

const canonical = "https://riotbasketballacademy.com/ja/events/sendai-2days-clinic-2027";
const INTEREST_FORM = "https://form.jotform.com/262590542634055";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "仙台・冬の2DAYSクリニック 2027｜1月30日（土）・31日（日）｜U12／U15",
  description: "2027年1月30日（土）・31日（日）、仙台で開く冬の2DAYSクリニック。U12（小学4〜6年生）とU15（中学1〜3年生）、各回150分。会場は仙台市内で調整中。無料の参加希望登録を受付中です。",
  alternates: { canonical },
  openGraph: {
    title: "仙台・冬の2DAYSクリニック 2027｜冬の仙台で、2日間の集中クリニック",
    description: "1月30日（土）・31日（日）／U12 9:30〜12:00・U15 13:30〜16:00／会場調整中。無料の参加希望登録を受付中。",
    url: canonical,
    locale: "ja_JP",
    type: "website",
    siteName: "Riot Basketball Academy",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png", alt: "Riot Basketball Academy" }],
  },
};

const sessions = [
  {
    date: "両日共通",
    tag: "U12",
    title: "U12クラス（小学4〜6年生）9:30〜12:00",
    body: "ウォームアップと測定から始まり、基礎（ファンダメンタル）、スキル練習、ゲーム形式までを150分でつなぎます。初めての方も、チームでプレーしている選手も参加できます。",
  },
  {
    date: "両日共通",
    tag: "U15",
    title: "U15クラス（中学1〜3年生）13:30〜16:00",
    body: "U12と同じ流れで、中学生の身体とプレーに合わせた内容にします。1日だけの参加も、2日通しの参加も可能です。各回定員30名です。",
  },
] as const;

const values = [
  ["2日間、集中して積み上げる", "1日で終わらせず、2日目に前日の続きから積み上げます"],
  ["基礎から、ゲームまで", "測定・基礎・スキル・ゲーム形式を1セッションの中でつなぎます"],
  ["今の所属のまま、参加できる", "所属チームはそのまま。移籍や勧誘の話は一切しません"],
] as const;

const faqs = [
  ["会場は決まっていますか？", "現在、仙台市内（太白区エリアを中心に）で調整中です。具体的な会場名は確定していません。決まり次第、このページと、参加希望登録をいただいた方へのご案内でお知らせします。"],
  ["参加費はいくらですか？", "1日3,850円、2日通し7,700円（いずれも税込）を予定しています。正式な申込は会場の確定後に開始します。現時点でお支払いは発生せず、決済も行いません。"],
  ["参加希望登録をすると参加が確定しますか？", "確定しません。希望登録は無料で、参加を確約するものではありません。会場が確定し、正式な申込が始まりましたら、登録いただいた方へご案内します。"],
  ["取消・返金の条件はどうなりますか？", "正式申込の開始時に、開催日からの日数に応じた取消・返金条件を、日付入りで申込画面に明示します。内容をご確認いただいたうえでお申し込みください。"],
  ["1日だけの参加はできますか？", "はい。1月30日だけ、31日だけの参加も可能です。2日通しの参加も選べます。"],
] as const;

export default function Sendai2DaysClinicPage() {
  return (
    <SiteFrame locale="ja" languagePage="schedule">
      <main className={styles.wrap}>
        {/* ===== ヒーロー ===== */}
        <header className={styles.hero}>
          <div className={styles.heroHead}>
            <div className={styles.plate}>
              <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={92} height={141} priority />
            </div>
            <div>
              <p className={styles.kicker}><Link href="/ja/schedule">← 開催日程</Link></p>
              <p className={styles.eyebrow}>SENDAI ／ WINTER 2DAYS CLINIC ／ 2027</p>
              <h1>仙台・冬の<br />2DAYSクリニック 2027</h1>
              <p className={styles.heroSub}>冬の仙台で、2日間の集中クリニック。<br />U12とU15、それぞれ150分。</p>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/rba-court-hero.png" alt="RBAのクリニックでプレーする育成年代の選手たち" width={1672} height={941} priority />
          </div>
          <dl className={styles.facts}>
            <div><dt>開催日</dt><dd>2027年1月30日（土）・31日（日）</dd></div>
            <div><dt>会場</dt><dd>仙台市内（太白区エリアを中心に調整中）</dd></div>
            <div><dt>対象・時間</dt><dd>U12（小4〜6）9:30〜12:00／U15（中1〜3）13:30〜16:00</dd></div>
            <div><dt>参加費（予定）</dt><dd>1日 3,850円／2日通し 7,700円（税込）</dd></div>
          </dl>
          <p className={styles.heroNote}>各回定員30名。正式な申込は会場の確定後に開始します。現時点では、無料の参加希望登録を受け付けています。</p>
          <p className={styles.ctaBand}>無料の参加希望登録を受付中</p>
        </header>

        {/* ===== クリニックについて ===== */}
        <section className={styles.section} aria-labelledby="about-title">
          <p className={styles.label}>ABOUT</p>
          <h2 id="about-title">冬の2日間を、成長に変える。</h2>
          <p>
            仙台・冬の2DAYSクリニックは、Riot Basketball Academy（RBA）が仙台で開く、育成年代のための2日間の集中クリニックです。
            1日目は基礎とスキルの確認、2日目はその続きと実践へ。2日間を通して参加することで、前日の学びを翌日に積み上げられます。
          </p>
          <p>
            1日だけの参加も可能です。今の所属チームのままで参加でき、移籍や勧誘の話は一切しません。
            所属チームの公式戦と重なる場合は、そちらを優先してください。
          </p>
          <div className={styles.values}>
            {values.map(([big, sub]) => (
              <div className={styles.value} key={big}>
                <p className={styles.valueBig}>{big}</p>
                <p className={styles.valueSub}>{sub}</p>
              </div>
            ))}
          </div>
          <div className={styles.photoRow}>
            <Image src="/journal/rba-united-yaima-cup-2026.jpg" alt="RBA UNITEDのユースカップでプレーする選手たち" width={1200} height={800} />
            <Image src="/media/shizugawa-2026/team.webp" alt="RBAの育成合宿に参加した選手たちの集合写真" width={1200} height={800} />
          </div>
          <p className={styles.caption}>写真：RBAの育成プログラムの様子</p>
        </section>

        {/* ===== セッション ===== */}
        <section className={styles.section} aria-labelledby="days-title">
          <p className={styles.label}>SESSIONS</p>
          <h2 id="days-title">各日のセッション</h2>
          <div className={styles.dayList}>
            {sessions.map((d) => (
              <article className={styles.day} key={d.title}>
                <p className={styles.dayMeta}>{d.date} ／ {d.tag}</p>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>各日の詳しい内容、集合場所、持ち物は会場の確定後にご案内します。日程・内容は調整の過程で変更となる場合があります。</p>
        </section>

        {/* ===== 参加希望登録 ===== */}
        <section id="entry" className={styles.entry} aria-labelledby="entry-title">
          <p className={styles.label}>INTEREST REGISTRATION</p>
          <h2 id="entry-title">まずは、無料の参加希望登録から。</h2>
          <p>
            現在は、参加を希望される方の<strong>希望登録（無料）</strong>を受け付けています。
            登録は参加を確定するものではありません。お支払いも発生しません。
          </p>
          <p>
            会場が確定し、正式な申込が始まりましたら、登録いただいた方へ<strong>ご案内</strong>します。
            その内容をご確認いただいたうえで、正式なお申し込みをご判断ください。
          </p>
          <ul className={styles.steps}>
            <li>申込相談フォームで種別「その他」を選ぶ</li>
            <li>本文に「仙台2DAYS参加希望」と、学年・希望日（1/30・1/31・両日）・人数を書く</li>
            <li>会場確定後、登録いただいた方へ正式申込のご案内をお送りします</li>
            <li>内容・条件を確認して正式申込へ（現時点で決済なし）</li>
          </ul>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href={INTEREST_FORM} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-2days-interest-form">無料の参加希望登録フォームへ →</a>
            <Link className={styles.ctaGhost} href="/ja/sendai-school">仙台スクール（U12・U15）を見る →</Link>
          </div>
          <p className={styles.note}>登録は参加を確約しません。返金不可の交通・宿泊予約は、正式な確定案内までお控えください。</p>
        </section>

        {/* ===== FAQ・案内 ===== */}
        <section className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title">よくあるご質問</h2>
          <div className={styles.faq}>
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          <nav className={styles.links} aria-label="関連ページ">
            <Link href="/ja/events/shinshun-sc-clinic-2027">仙台・新春S&Cクリニック（1月2・3日）</Link>
            <Link href="/ja/sendai-school">仙台 U12・U15 スクール</Link>
            <Link href="/ja/schedule">開催日程</Link>
            <Link href="/ja/policies">安全・参加方針</Link>
          </nav>
          <p>お問い合わせ　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
          <p className={styles.sign}><strong>育成に、品格を。可能性に、自由を。</strong><br />MORE THAN BASKETBALL.</p>
        </section>

        <MobileCtaBar note="仙台・冬の2DAYS｜1/30（土）・31（日）" label="無料の参加希望登録へ" href="#entry" />
      </main>
    </SiteFrame>
  );
}
