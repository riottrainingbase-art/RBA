import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import styles from "./page.module.css";

const canonical = "https://riotbasketballacademy.com/ja/events/fukuoka-global-youth-cup-2027";
const INTEREST_FORM = "https://form.jotform.com/263328018692057";
const INTEREST_PAGE = "/ja/my-homecourt/fukuoka-u13-2027";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "RBA FUKUOKA GLOBAL YOUTH CUP 2027（仮称）｜福岡 U13国際交流大会｜2027年4月24日（土）・25日（日）",
  description: "2027年4月24日（土）・25日（日）、福岡で開くU13国際交流大会（仮称）。2014年生まれを中心とした育成型の親善大会に、フィリピンのU13チームが来日を計画。会場は福岡・宗像エリアで調整中。参加・協力の意向登録は無料です。",
  alternates: {
    canonical,
    languages: {
      ja: "https://riotbasketballacademy.com/ja/events/fukuoka-global-youth-cup-2027",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/events/fukuoka-global-youth-cup-2027",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/events/fukuoka-global-youth-cup-2027",
    },
  },
  openGraph: {
    title: "RBA FUKUOKA GLOBAL YOUTH CUP 2027（仮称）｜福岡から、世界とつながる",
    description: "U13・2014年生まれ中心の育成型国際交流大会。4月24日（土）・25日（日）／会場調整中。無料の参加・協力意向登録を受付中。",
    url: canonical,
    locale: "ja_JP",
    type: "website",
    siteName: "Riot Basketball Academy",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png", alt: "Riot Basketball Academy" }],
  },
};

const days = [
  {
    date: "4月23日（金）",
    tag: "予定・調整中",
    title: "交流練習・親善試合",
    body: "本大会に先立ち、参加チーム同士の交流練習と親善試合の実施を目指しています。実施の可否・会場・時刻は、会場の確定に合わせて調整中です。",
  },
  {
    date: "4月24日（土）",
    tag: "本大会 1日目",
    title: "出会いのコートへ",
    body: "国内外のU13チームが福岡に集い、交流大会の初日を迎えます。初めて対戦する相手、初めて組む仲間との一戦一戦を、学びの機会として設計します。",
  },
  {
    date: "4月25日（日）",
    tag: "本大会 2日目",
    title: "挑戦を、持ち帰る",
    body: "2日目の交流試合と振り返りまで。勝敗の記録だけでなく、この2日間で得た挑戦と気づきを、それぞれの日常のコートへ持ち帰ります。",
  },
] as const;

const values = [
  ["育成が、中心にある", "勝敗だけを目的にしない育成型の親善大会として設計します"],
  ["全選手に、出場機会を", "参加するすべての選手がコートに立つ機会をつくります"],
  ["国を越えた、同世代の出会い", "フィリピンのU13チームが来日を計画。言葉を越える交流を福岡で"],
] as const;

const faqs = [
  ["会場は決まっていますか？", "現在、福岡・宗像エリアで調整中です。具体的な会場名は確定していません。決まり次第、このページと登録いただいた方へのご案内でお知らせします。"],
  ["参加費はいくらですか？", "参加費は未定です。現時点でお支払いは発生せず、決済も行いません。正式な参加条件は、会場が確定した後に書面でご案内します。"],
  ["意向登録をすると参加が確定しますか？", "確定しません。意向登録は無料で、参加や出場を確約するものではありません。会場・日程・参加条件が整った段階で、対象の方へ個別に正式なご案内をお送りします。"],
  ["今の所属チームのままで参加できますか？", "はい。選手は今の所属チームのまま参加を検討できます。チーム単位での参加、指導者・開催協力者としての関わりも歓迎します。立場別の登録方法は意向登録ページをご覧ください。"],
  ["対象年齢を教えてください。", "U13世代を対象に、2014年生まれの選手を中心としています。国内外の育成年代の選手が対象です。年齢・男女構成・対戦条件の詳細は、参加チームとの調整後に確定します。"],
] as const;

export default function FukuokaGlobalYouthCupPage() {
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
              <p className={styles.eyebrow}>RBA UNITED ／ JAPAN × PHILIPPINES ／ 2027</p>
              <h1>RBA FUKUOKA<br />GLOBAL YOUTH CUP 2027<span className={styles.kasho}>（仮称）</span></h1>
              <p className={styles.heroSub}>福岡から、世界とつながる。<br />同世代と出会い、挑戦する、育成の2日間。</p>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/rba-court-hero.png" alt="RBAのクリニックでプレーする育成年代の選手たち" width={1672} height={941} priority />
          </div>
          <dl className={styles.facts}>
            <div><dt>開催日</dt><dd>2027年4月24日（土）・25日（日）</dd></div>
            <div><dt>会場</dt><dd>福岡・宗像エリアで調整中</dd></div>
            <div><dt>対象</dt><dd>U13（2014年生まれ中心）</dd></div>
            <div><dt>規模</dt><dd>8チーム・選手約84〜112名を目標</dd></div>
          </dl>
          <p className={styles.heroNote}>4月23日（金）には、交流練習・親善試合の実施も目指しています（予定・調整中）。</p>
          <p className={styles.ctaBand}>参加・協力の意向登録を受付中（無料）</p>
        </header>

        {/* ===== 大会について ===== */}
        <section className={styles.section} aria-labelledby="about-title">
          <p className={styles.label}>ABOUT</p>
          <h2 id="about-title">育成のための、国際交流大会。</h2>
          <p>
            RBA FUKUOKA GLOBAL YOUTH CUP 2027（仮称）は、Riot Basketball Academy（RBA）が福岡で主催する、U13世代の国際交流大会です。
            国内外の育成年代の選手たちが同じコートに立ち、試合と交流を通じて互いに学び合う場をつくります。
          </p>
          <p>
            この大会は、勝敗だけを目的としない<strong>育成型の親善大会</strong>です。参加するすべての選手に出場機会を用意し、
            初めて出会う相手との対戦、初めて組む仲間との連携、そのすべてを成長の材料にします。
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
          <p className={styles.caption}>写真：RBAの育成プログラム・国際交流の様子</p>
        </section>

        {/* ===== 国際交流 ===== */}
        <section className={styles.dark} aria-labelledby="intl-title">
          <p className={styles.labelLight}>INTERNATIONAL EXCHANGE</p>
          <h2 id="intl-title">海の向こうの同世代が、<br />福岡にやって来ます。</h2>
          <p>
            本大会には、フィリピンのU13チーム（2014年生まれ）が来日し、交流に参加することを計画しています。
            普段は出会うことのない海外の同世代との対戦と交流は、選手たちにとって、バスケットボールの技術だけでなく、
            言葉や文化を越えて伝える力、受け止める力を育てる機会になります。
          </p>
          <p>
            8チーム・選手約84〜112名の規模を目標に、国内のチーム・選手と海外チームが同じコートで学び合う2日間を目指します。
          </p>
        </section>

        {/* ===== 日程 ===== */}
        <section className={styles.section} aria-labelledby="days-title">
          <p className={styles.label}>SCHEDULE</p>
          <h2 id="days-title">3日間の流れ（予定）</h2>
          <div className={styles.dayList}>
            {days.map((d) => (
              <article className={styles.day} key={d.date}>
                <p className={styles.dayMeta}>{d.date} ／ {d.tag}</p>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>各日の開始・終了時刻、対戦カード、集合場所は会場の確定後にご案内します。日程・内容は調整の過程で変更となる場合があります。</p>
        </section>

        {/* ===== 意向登録 ===== */}
        <section id="entry" className={styles.entry} aria-labelledby="entry-title">
          <p className={styles.label}>INTEREST REGISTRATION</p>
          <h2 id="entry-title">まずは、無料の意向登録から。</h2>
          <p>
            現在は、参加・協力を希望される方の<strong>意向登録（無料）</strong>を受け付けています。
            登録は参加を確定するものではありません。お支払いも発生しません。
          </p>
          <p>
            会場が確定し、正式な参加条件が整いましたら、登録いただいた方へ<strong>書面でご案内</strong>します。
            その内容をご確認いただいたうえで、正式なお申し込みをご判断ください。
          </p>
          <ul className={styles.steps}>
            <li>無料で参加・協力の意向を登録（保護者・成人の連絡先のみ）</li>
            <li>RBAが人数、希望、会場、受入条件を調整</li>
            <li>正式条件が確定した場合に、対象の方へ個別に案内</li>
            <li>内容・条件を確認して正式申込へ（現時点で決済なし）</li>
          </ul>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href={INTEREST_FORM} target="_blank" rel="noopener noreferrer" data-growth-id="fukuoka-cup-interest-form">無料の意向登録フォームへ →</a>
            <Link className={styles.ctaGhost} href={INTEREST_PAGE}>選手・チーム・協力者別の登録案内 →</Link>
          </div>
          <p className={styles.note}>登録は参加や出場を確約しません。返金不可の交通・宿泊予約は、正式な確定案内までお控えください。未成年者の氏名、詳細な生年月日、健康情報、写真はこの段階では不要です。</p>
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
            <Link href={INTEREST_PAGE}>福岡U13国際交流 意向登録ページ</Link>
            <Link href="/ja/united">RBA UNITED</Link>
            <Link href="/ja/schedule">開催日程</Link>
            <Link href="/ja/policies">安全・参加方針</Link>
          </nav>
          <p>お問い合わせ　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
          <p className={styles.sign}><strong>育成に、品格を。可能性に、自由を。</strong><br />MORE THAN BASKETBALL.</p>
        </section>

        <MobileCtaBar note="福岡 U13国際交流大会｜4/24（土）・25（日）" label="無料の意向登録へ" href="#entry" />
      </main>
    </SiteFrame>
  );
}
