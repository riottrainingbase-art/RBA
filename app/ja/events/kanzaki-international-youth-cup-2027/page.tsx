import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import styles from "./page.module.css";

const canonical = "https://riotbasketballacademy.com/ja/events/kanzaki-international-youth-cup-2027";
const INTEREST_MAIL = "mailto:riot.training.base@gmail.com?subject=" + encodeURIComponent("KANZAKI INTERNATIONAL YOUTH CUP 2027（仮称）関心登録") + "&body=" + encodeURIComponent("チーム名／所属：\n担当者氏名：\n対象部門（U12＝2014年生まれ／U13＝2013年生まれ）：\n関心の内容（参加／協力／その他）：\n");

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "RBA × HBC KANZAKI INTERNATIONAL YOUTH CUP 2027（仮称）｜千葉・神崎 U12／U13国際ユースカップ｜2027年3月27日（土）・28日（日）",
  description: "2027年3月27日（土）・28日（日）、千葉県香取郡神崎町の神崎中学校体育館で開く国際ユースカップ（仮称）。U12（2014年生まれ）とU13（2013年生まれ）、各4試合を予定。フィリピンのユースチーム（選手16名・コーチ4名）が国際ゲストとして参加します。国内チームの参加費は未定のため、まずは無料の関心登録から。",
  alternates: { canonical },
  openGraph: {
    title: "RBA × HBC KANZAKI INTERNATIONAL YOUTH CUP 2027（仮称）｜神崎から、世界とつながる",
    description: "U12・U13の国際ユースカップ。3月27日（土）・28日（日）／神崎中学校体育館（両日18:00まで）。参加費未定のため、無料の関心登録を受付中。",
    url: canonical,
    locale: "ja_JP",
    type: "website",
    siteName: "Riot Basketball Academy",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png", alt: "Riot Basketball Academy" }],
  },
};

const days = [
  {
    date: "3月27日（土）",
    tag: "大会 1日目",
    title: "出会いのコートへ",
    body: "国内外のU12・U13チームが神崎に集い、大会の初日を迎えます。各部門4試合（2日間）の計画で、初めて対戦する相手との一戦一戦を学びの機会として設計します。体育館の利用は18:00までです。",
  },
  {
    date: "3月28日（日）",
    tag: "大会 2日目",
    title: "挑戦を、持ち帰る",
    body: "2日目の試合と振り返りまで。勝敗の記録だけでなく、この2日間で得た挑戦と気づきを、それぞれの日常のコートへ持ち帰ります。体育館の利用は18:00までです。",
  },
] as const;

const values = [
  ["育成が、中心にある", "勝敗だけを目的にしない育成型の大会として設計します"],
  ["各部門、4試合を予定", "U12・U13の各部門で、2日間・4試合の対戦機会を計画しています"],
  ["国を越えた、同世代の出会い", "フィリピンのユースチームが国際ゲストとして参加します"],
] as const;

const faqs = [
  ["参加費はいくらですか？", "国内チームの参加費は未定です。現時点でお支払いは発生せず、決済も行いません。正式な参加条件は、決まり次第、書面でご案内します。そのため本ページでは、固定価格での申込ではなく、無料の関心登録を受け付けています。"],
  ["関心登録をすると参加が確定しますか？", "確定しません。関心登録は無料で、参加や出場を確約するものではありません。参加条件が整った段階で、登録いただいた方へ個別に正式なご案内をお送りします。"],
  ["対象年齢を教えてください。", "U12は2014年生まれ、U13は2013年生まれが対象です。各部門4試合を予定しています。"],
  ["国際ゲストについて教えてください。", "フィリピンのユースチーム（選手16名・コーチ4名）が、国際ゲストとして参加します。"],
  ["U17のショーケースはありますか？", "U17ショーケース部門は現在調整中です。開催は確定していません。決まり次第、このページでお知らせします。"],
  ["会場と終了時刻を教えてください。", "会場は神崎中学校体育館（千葉県香取郡神崎町）です。HBC Wolvesを通じて、両日とも18:00まで体育館を利用できます。各日の開始時刻・対戦カード・集合場所は、確定後にご案内します。"],
] as const;

export default function KanzakiInternationalYouthCupPage() {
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
              <p className={styles.eyebrow}>RBA × HBC WOLVES ／ JAPAN × PHILIPPINES ／ 2027</p>
              <h1>RBA × HBC<br />KANZAKI INTERNATIONAL<br />YOUTH CUP 2027<span className={styles.kasho}>（仮称）</span></h1>
              <p className={styles.heroSub}>神崎から、世界とつながる。<br />同世代と出会い、挑戦する、育成の2日間。</p>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/rba-court-hero.png" alt="RBAのクリニックでプレーする育成年代の選手たち" width={1672} height={941} priority />
          </div>
          <dl className={styles.facts}>
            <div><dt>開催日</dt><dd>2027年3月27日（土）・28日（日）</dd></div>
            <div><dt>会場</dt><dd>神崎中学校体育館（千葉県香取郡神崎町）</dd></div>
            <div><dt>対象</dt><dd>U12（2014年生まれ）／U13（2013年生まれ）</dd></div>
            <div><dt>試合数</dt><dd>各部門 4試合を予定</dd></div>
          </dl>
          <p className={styles.heroNote}>体育館は両日とも18:00まで利用できます（HBC Wolvesを通じて確保）。U17ショーケース部門は調整中です（開催未確定）。</p>
          <p className={styles.ctaBand}>関心登録を受付中（無料）</p>
        </header>

        {/* ===== 大会について ===== */}
        <section className={styles.section} aria-labelledby="about-title">
          <p className={styles.label}>ABOUT</p>
          <h2 id="about-title">育成のための、国際ユースカップ。</h2>
          <p>
            RBA × HBC KANZAKI INTERNATIONAL YOUTH CUP 2027（仮称）は、Riot Basketball Academy（RBA）とHBC Wolvesが千葉県神崎町で開く、U12・U13世代の国際ユースカップです。
            国内外の育成年代の選手たちが同じコートに立ち、試合と交流を通じて互いに学び合う場をつくります。
          </p>
          <p>
            この大会は、勝敗だけを目的としない<strong>育成型の大会</strong>です。U12（2014年生まれ）とU13（2013年生まれ）の各部門で<strong>4試合</strong>を予定し、
            初めて出会う相手との対戦、そのすべてを成長の材料にします。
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
          <p className={styles.labelLight}>INTERNATIONAL GUEST</p>
          <h2 id="intl-title">海の向こうの同世代が、<br />神崎にやって来ます。</h2>
          <p>
            本大会には、フィリピンのユースチーム（選手16名・コーチ4名）が国際ゲストとして参加します。
            普段は出会うことのない海外の同世代との対戦と交流は、選手たちにとって、バスケットボールの技術だけでなく、
            言葉や文化を越えて伝える力、受け止める力を育てる機会になります。
          </p>
          <p>
            U17ショーケース部門については、現在調整中です。開催は確定しておらず、決まり次第このページでお知らせします。
          </p>
        </section>

        {/* ===== 日程 ===== */}
        <section className={styles.section} aria-labelledby="days-title">
          <p className={styles.label}>SCHEDULE</p>
          <h2 id="days-title">2日間の流れ（予定）</h2>
          <div className={styles.dayList}>
            {days.map((d) => (
              <article className={styles.day} key={d.date}>
                <p className={styles.dayMeta}>{d.date} ／ {d.tag}</p>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>各日の開始時刻、対戦カード、集合場所は確定後にご案内します。日程・内容は調整の過程で変更となる場合があります。</p>
        </section>

        {/* ===== 関心登録 ===== */}
        <section id="entry" className={styles.entry} aria-labelledby="entry-title">
          <p className={styles.label}>INTEREST REGISTRATION</p>
          <h2 id="entry-title">まずは、無料の関心登録から。</h2>
          <p>
            国内チームの参加費は<strong>未定</strong>です。そのため、固定価格での申込は行わず、まずは参加・協力に関心のあるチーム・関係者の<strong>関心登録（無料）</strong>を受け付けています。
            登録は参加を確定するものではありません。お支払いも発生しません。
          </p>
          <p>
            正式な参加条件が整いましたら、登録いただいた方へ<strong>書面でご案内</strong>します。
            その内容をご確認いただいたうえで、正式なお申し込みをご判断ください。
          </p>
          <ul className={styles.steps}>
            <li>メールで関心登録（チーム名・担当者・対象部門をお知らせください）</li>
            <li>RBAが人数、希望、受入条件を調整</li>
            <li>正式条件が確定した場合に、対象の方へ個別に案内</li>
            <li>内容・条件を確認して正式申込へ（現時点で決済なし）</li>
          </ul>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href={INTEREST_MAIL} data-growth-id="kanzaki-cup-interest-mail">無料の関心登録メールへ →</a>
            <Link className={styles.ctaGhost} href="/ja/united">RBA UNITEDについて →</Link>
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
            <Link href="/ja/united">RBA UNITED</Link>
            <Link href="/ja/schedule">開催日程</Link>
            <Link href="/ja/policies">安全・参加方針</Link>
          </nav>
          <p>お問い合わせ　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
          <p className={styles.sign}><strong>育成に、品格を。可能性に、自由を。</strong><br />MORE THAN BASKETBALL.</p>
        </section>

        <MobileCtaBar note="神崎 国際ユースカップ｜3/27（土）・28（日）" label="無料の関心登録へ" href="#entry" />
      </main>
    </SiteFrame>
  );
}
