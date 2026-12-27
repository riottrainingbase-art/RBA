import Image from "next/image";
import Link from "next/link";
import { DocumentLanguage } from "./document-language";
import styles from "./simplified-chinese-hub.module.css";

/**
 * Lightweight shell for the Simplified Chinese international hub.
 * The site's Locale system covers en / ja / zh-tw / ko (plus the Malay guide
 * pages); Simplified Chinese is served on this hub only, in the same shell
 * grammar as the Malay pages, until a full zh-cn locale is justified.
 */
const languages = [
  ["English", "/international", "en"],
  ["日本語", "/ja/international", "ja"],
  ["繁體中文", "/zh-tw/international", "zh-Hant-TW"],
  ["한국어", "/ko/international", "ko"],
  ["简体中文", "/zh-cn/international", "zh-Hans"],
] as const;
const teamForm = "https://form.jotform.com/263084520901047";
const wa = "https://wa.me/818032483703?text=" + encodeURIComponent("您好，我想咨询RBA赴日篮球交流项目。我的单位、年龄组别、希望日期与交流目的如下：");

export function SimplifiedChineseHub({ children }: { children: React.ReactNode }) {
  return (
    <div lang="zh-Hans" className={styles.shell}>
      <DocumentLanguage language="zh-Hans" />
      <a className={styles.skip} href="#cn-main">跳至主要内容</a>
      <header className={styles.header}>
        <Link className={styles.brand} href="/zh-cn/international">
          <Image src="/rba-logo-original.jpg" width={42} height={58} alt="RBA 标志" priority />
          <span>RIOT BASKETBALL<br />ACADEMY</span>
        </Link>
        <nav aria-label="简体中文导航及其他语言版本" className={styles.nav}>
          <Link href="/zh-cn">简体中文首页</Link>
          <Link href="/zh-cn/journal">育成专栏</Link>
          <a href="mailto:riot.training.base@gmail.com">电子邮件咨询</a>
          <a href="/zh-tw/international">繁體中文完整网站</a>
          <a href="/international">English</a>
          <a href={wa} target="_blank" rel="noreferrer">WhatsApp 咨询</a>
        </nav>
        <a className={styles.contact} href={teamForm} target="_blank" rel="noopener noreferrer">申请球队策划 ↗</a>
      </header>
      <nav className={styles.languages} aria-label="语言选择">
        {languages.map(([label, href, lang]) => (
          <a key={lang} href={href} hrefLang={lang} lang={lang} aria-current={lang === "zh-Hans" ? "true" : undefined}>{label}</a>
        ))}
      </nav>
      <main id="cn-main">
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>RBA INTERNATIONAL · 日本 × 亚洲</p>
            <h1>潜能，不受国界限制。</h1>
            <p className={styles.intro}>Riot Basketball Academy（RBA）为海外球队、学校、篮球学院与教练，规划有明确学习目的的赴日交流。本页以简体中文完整说明2027年接待时段、已公布费用、市场行情与详细条件——付款、退款、保险与监督安排，都在您承诺之前写清楚。</p>
            <a className={styles.action} href={teamForm} target="_blank" rel="noopener noreferrer">申请球队策划（免费咨询）<span aria-hidden="true">↗</span></a>
            <a className={styles.actionGhost} href="#cn-conditions">先看详细条件与费用 ↓</a>
          </div>
          <Image className={styles.heroImage} src="/rba-court-hero.png" alt="日本室内篮球场" width={832} height={468} sizes="(max-width: 800px) 100vw, 45vw" />
        </section>
        <div id="cn-conditions" className={styles.layer}>{children}</div>
        <aside className={styles.notice}>
          <strong>关于本页与语言</strong>
          <p>本页是RBA国际接待中心的简体中文版。简体中文首页与育成专栏也可阅读。RBA官方网站的完整内容目前提供英文、日文、繁体中文与韩文版；本页的接待条件、费用与退款标准与各语言版本完全一致，不因语言而不同。咨询可使用简体中文，我们以中文书面回复。任何项目的正式条件，以双方确认的书面报价为准。</p>
          <a href="/zh-tw/international">前往繁体中文国际中心 →</a>
        </aside>
      </main>
      <footer className={styles.footer}>
        <div>
          <strong>RIOT BASKETBALL ACADEMY</strong>
          <p>日本 · 仙台</p>
          <p>© 2026 Riot Basketball Academy</p>
        </div>
        <div>
          <a href="/international">International (English)</a>
          <a href="/ja/international">国際交流（日本語）</a>
          <a href="/zh-tw/international">國際交流（繁體中文）</a>
          <a href="/ko/international">국제 교류 (한국어)</a>
        </div>
        <div>
          <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a>
          <a href={teamForm} target="_blank" rel="noopener noreferrer">球队策划咨询表单</a>
        </div>
      </footer>
    </div>
  );
}
