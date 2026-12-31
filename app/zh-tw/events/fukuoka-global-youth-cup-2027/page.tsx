import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import styles from "./page.module.css";

const canonical = "https://riotbasketballacademy.com/zh-tw/events/fukuoka-global-youth-cup-2027";
const INTEREST_FORM = "https://form.jotform.com/263328018692057";
const INTEREST_PAGE = "/ja/my-homecourt/fukuoka-u13-2027";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "RBA FUKUOKA GLOBAL YOUTH CUP 2027（暫定名稱）｜福岡 U13國際交流大會｜2027年4月24日（週六）・25日（週日）",
  description: "2027年4月24日（週六）・25日（週日），在福岡舉辦的U13國際交流大會（暫定名稱）。以2014年出生球員為中心的培育型友誼大會，菲律賓U13球隊正計畫來日參加。會場正在福岡・宗像地區協調中。參加・合作意願登記免費。",
  alternates: {
    canonical,
    languages: {
      ja: "https://riotbasketballacademy.com/ja/events/fukuoka-global-youth-cup-2027",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/events/fukuoka-global-youth-cup-2027",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/events/fukuoka-global-youth-cup-2027",
    },
  },
  openGraph: {
    title: "RBA FUKUOKA GLOBAL YOUTH CUP 2027（暫定名稱）｜從福岡，連結世界",
    description: "U13・以2014年出生球員為中心的培育型國際交流大會。4月24日（週六）・25日（週日）／會場協調中。免費參加・合作意願登記受理中。",
    url: canonical,
    locale: "zh_TW",
    type: "website",
    siteName: "Riot Basketball Academy",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png", alt: "Riot Basketball Academy" }],
  },
};

const days = [
  {
    date: "4月23日（週五）",
    tag: "預定・協調中",
    title: "交流練習・友誼賽",
    body: "在本大會之前，我們希望舉辦參賽球隊之間的交流練習與友誼賽。是否舉辦、會場與時間，將配合會場的確定進行調整。",
  },
  {
    date: "4月24日（週六）",
    tag: "大會第1天",
    title: "走上相遇的球場",
    body: "來自國內外的U13球隊匯聚福岡，迎來交流大會的第一天。與第一次交手的對手、第一次並肩的隊友之間的每一場比賽，都設計為學習的機會。",
  },
  {
    date: "4月25日（週日）",
    tag: "大會第2天",
    title: "把挑戰，帶回去",
    body: "直到第二天的交流比賽與總結回顧。帶回去的不只是勝負的紀錄，還有這兩天獲得的挑戰與感悟，帶回各自日常的球場。",
  },
] as const;

const values = [
  ["培育，位於中心", "設計為不以勝負為唯一目的的培育型友誼大會"],
  ["每一位球員，都有上場機會", "為所有參賽球員創造站上球場的機會"],
  ["跨越國界的同齡相遇", "菲律賓U13球隊正計畫來日。在福岡，展開超越語言的交流"],
] as const;

const faqs = [
  ["會場定下來了嗎？", "目前正在福岡・宗像地區協調中，具體會場名稱尚未確定。確定後，我們會在本頁面以及向已登記朋友發出的通知中告知。"],
  ["參加費是多少？", "參加費尚未確定。現階段不會產生任何付款，也不會進行結算。正式參加條件將在會場確定後以書面形式通知。"],
  ["登記意願後，參加就確定了嗎？", "不確定。意願登記免費，並不保證參加或出場。待會場、日期與參加條件齊備後，我們會向符合條件的朋友個別發送正式通知。"],
  ["可以保留現在的所屬球隊參加嗎？", "可以。球員可以在保留現所屬球隊的情況下考慮參加。也歡迎以球隊為單位參加，以及以教練、協辦者身分參與。各身分的登記方式請查看意願登記頁面。"],
  ["請告訴我對象年齡。", "對象為U13世代，以2014年出生的球員為中心。國內外培育年齡段的球員均可參加。年齡、男女構成與對戰條件的詳情，將在與參賽球隊調整後確定。"],
] as const;

export default function FukuokaGlobalYouthCupPageZhTw() {
  return (
    <SiteFrame locale="zh-tw" languagePage="schedule">
      <main className={styles.wrap}>
        {/* ===== 主視覺 ===== */}
        <header className={styles.hero}>
          <div className={styles.heroHead}>
            <div className={styles.plate}>
              <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={92} height={141} priority />
            </div>
            <div>
              <p className={styles.kicker}><Link href="/zh-tw/schedule">← 活動日程</Link></p>
              <p className={styles.eyebrow}>RBA UNITED ／ JAPAN × PHILIPPINES ／ 2027</p>
              <h1>RBA FUKUOKA<br />GLOBAL YOUTH CUP 2027<span className={styles.kasho}>（暫定名稱）</span></h1>
              <p className={styles.heroSub}>從福岡，連結世界。<br />與同齡人相遇、挑戰的培育兩日。</p>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/rba-court-hero.png" alt="在RBA訓練營中打球的培育年齡段球員們" width={1672} height={941} priority />
          </div>
          <dl className={styles.facts}>
            <div><dt>舉辦日期</dt><dd>2027年4月24日（週六）・25日（週日）</dd></div>
            <div><dt>會場</dt><dd>福岡・宗像地區協調中</dd></div>
            <div><dt>對象</dt><dd>U13（以2014年出生為中心）</dd></div>
            <div><dt>規模</dt><dd>目標8支球隊・球員約84〜112名</dd></div>
          </dl>
          <p className={styles.heroNote}>4月23日（週五），我們也希望舉辦交流練習・友誼賽（預定・協調中）。</p>
          <p className={styles.ctaBand}>參加・合作意願登記受理中（免費）</p>
        </header>

        {/* ===== 關於大會 ===== */}
        <section className={styles.section} aria-labelledby="about-title">
          <p className={styles.label}>ABOUT</p>
          <h2 id="about-title">為培育而辦的國際交流大會。</h2>
          <p>
            RBA FUKUOKA GLOBAL YOUTH CUP 2027（暫定名稱），是由 Riot Basketball Academy（RBA）在福岡主辦的 U13 世代國際交流大會。
            讓國內外培育年齡段的球員站上同一塊球場，打造透過比賽與交流互相學習的場所。
          </p>
          <p>
            本大會是<strong>培育型友誼大會</strong>，不以勝負為唯一目的。為所有參賽球員準備上場機會，
            把與第一次相遇的對手的交鋒、與第一次並肩的隊友的配合，全部化為成長的養分。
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
            <Image src="/journal/rba-united-yaima-cup-2026.jpg" alt="在RBA UNITED青少年盃賽中打球的球員們" width={1200} height={800} />
            <Image src="/media/shizugawa-2026/team.webp" alt="參加RBA培育集訓的球員們合影" width={1200} height={800} />
          </div>
          <p className={styles.caption}>照片：RBA培育計畫・國際交流的場景</p>
        </section>

        {/* ===== 國際交流 ===== */}
        <section className={styles.dark} aria-labelledby="intl-title">
          <p className={styles.labelLight}>INTERNATIONAL EXCHANGE</p>
          <h2 id="intl-title">海那邊的同齡人，<br />將來到福岡。</h2>
          <p>
            本大會計畫邀請菲律賓U13球隊（2014年出生）來日參加交流。
            與平時無緣相遇的海外同齡人交手與交流，對球員們來說，不僅關乎籃球技術的提升，
            也是培養跨越語言與文化去傳達、去接納的能力的機會。
          </p>
          <p>
            以8支球隊、球員約84〜112名的規模為目標，打造國內球隊與球員和海外球隊在同一塊球場互相學習的兩天。
          </p>
        </section>

        {/* ===== 日程 ===== */}
        <section className={styles.section} aria-labelledby="days-title">
          <p className={styles.label}>SCHEDULE</p>
          <h2 id="days-title">三天流程（預定）</h2>
          <div className={styles.dayList}>
            {days.map((d) => (
              <article className={styles.day} key={d.date}>
                <p className={styles.dayMeta}>{d.date} ／ {d.tag}</p>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>每天的開始・結束時間、對戰安排與集合地點，將在會場確定後通知。日程與內容可能在調整過程中變更。</p>
        </section>

        {/* ===== 意願登記 ===== */}
        <section id="entry" className={styles.entry} aria-labelledby="entry-title">
          <p className={styles.label}>INTEREST REGISTRATION</p>
          <h2 id="entry-title">先從免費意願登記開始。</h2>
          <p>
            目前正在受理希望參加・合作朋友的<strong>意願登記（免費）</strong>。
            登記並不意味著參加確定，也不會產生付款。
          </p>
          <p>
            會場確定、正式參加條件齊備後，我們會向已登記的朋友<strong>以書面形式通知</strong>。
            請在確認內容後，再判斷是否正式報名。
          </p>
          <ul className={styles.steps}>
            <li>免費登記參加・合作意願（僅需家長・成年人的聯絡方式）</li>
            <li>RBA調整人數、需求、會場與接待條件</li>
            <li>正式條件確定後，向符合條件的朋友個別通知</li>
            <li>確認內容與條件後進入正式報名（現階段無結算）</li>
          </ul>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href={INTEREST_FORM} target="_blank" rel="noopener noreferrer" data-growth-id="fukuoka-cup-interest-form">免費意願登記表單 →</a>
            <Link className={styles.ctaGhost} href={INTEREST_PAGE}>依球員・球隊・協辦者身分的登記說明（日文） →</Link>
          </div>
          <p className={styles.note}>登記並不保證參加或出場。在收到正式確認通知前，請勿預訂不可退款的交通與住宿。此階段不需要未成年人的姓名、詳細出生日期、健康資訊與照片。</p>
        </section>

        {/* ===== FAQ・指南 ===== */}
        <section className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title">常見問題</h2>
          <div className={styles.faq}>
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          <nav className={styles.links} aria-label="相關頁面">
            <Link href={INTEREST_PAGE}>福岡U13國際交流 意願登記頁面（日文）</Link>
            <Link href="/zh-tw/united">RBA UNITED</Link>
            <Link href="/zh-tw/schedule">活動日程</Link>
            <Link href="/zh-tw/policies">安全・參加方針</Link>
          </nav>
          <p>諮詢　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
          <p className={styles.sign}><strong>培育，有品格。可能，有自由。</strong><br />MORE THAN BASKETBALL.</p>
        </section>

        <MobileCtaBar note="福岡 U13國際交流大會｜4/24（週六）・25（週日）" label="免費意願登記" href="#entry" />
      </main>
    </SiteFrame>
  );
}
