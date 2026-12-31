import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import styles from "./page.module.css";

const canonical = "https://riotbasketballacademy.com/zh-cn/events/fukuoka-global-youth-cup-2027";
const INTEREST_FORM = "https://form.jotform.com/263328018692057";
const INTEREST_PAGE = "/ja/my-homecourt/fukuoka-u13-2027";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "RBA FUKUOKA GLOBAL YOUTH CUP 2027（暂定名称）｜福冈 U13国际交流大会｜2027年4月24日（周六）・25日（周日）",
  description: "2027年4月24日（周六）・25日（周日），在福冈举办的U13国际交流大会（暂定名称）。以2014年出生球员为中心的育成型友谊大会，菲律宾U13球队正计划来日参加。会场正在福冈・宗像地区协调中。参加・合作意向登记免费。",
  alternates: {
    canonical,
    languages: {
      ja: "https://riotbasketballacademy.com/ja/events/fukuoka-global-youth-cup-2027",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/events/fukuoka-global-youth-cup-2027",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/events/fukuoka-global-youth-cup-2027",
    },
  },
  openGraph: {
    title: "RBA FUKUOKA GLOBAL YOUTH CUP 2027（暂定名称）｜从福冈，连接世界",
    description: "U13・以2014年出生球员为中心的育成型国际交流大会。4月24日（周六）・25日（周日）／会场协调中。免费参加・合作意向登记受理中。",
    url: canonical,
    locale: "zh_CN",
    type: "website",
    siteName: "Riot Basketball Academy",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png", alt: "Riot Basketball Academy" }],
  },
};

const days = [
  {
    date: "4月23日（周五）",
    tag: "预定・协调中",
    title: "交流练习・友谊赛",
    body: "在本大会之前，我们希望组织参赛球队之间的交流练习与友谊赛。是否举办、会场与时间，将配合会场的确定进行调整。",
  },
  {
    date: "4月24日（周六）",
    tag: "大会第1天",
    title: "走上相遇的球场",
    body: "来自国内外的U13球队汇聚福冈，迎来交流大会的第一天。与第一次交手的对手、第一次并肩的队友之间的每一场比赛，都设计为学习的机会。",
  },
  {
    date: "4月25日（周日）",
    tag: "大会第2天",
    title: "把挑战，带回去",
    body: "直到第二天的交流比赛与总结回顾。带回去的不只是胜负的记录，还有这两天获得的挑战与感悟，带回各自日常的球场。",
  },
] as const;

const values = [
  ["育成，位于中心", "设计为不以胜负为唯一目的的育成型友谊大会"],
  ["每一位球员，都有上场机会", "为所有参赛球员创造站上球场的机会"],
  ["跨越国界的同龄相遇", "菲律宾U13球队正计划来日。在福冈，展开超越语言的交流"],
] as const;

const faqs = [
  ["会场定下来了吗？", "目前正在福冈・宗像地区协调中，具体会场名称尚未确定。确定后，我们会在本页面以及向已登记朋友发出的通知中告知。"],
  ["参加费是多少？", "参加费尚未确定。现阶段不会产生任何付款，也不会进行结算。正式参加条件将在会场确定后以书面形式通知。"],
  ["登记意向后，参加就确定了吗？", "不确定。意向登记免费，并不保证参加或出场。待会场、日期与参加条件齐备后，我们会向符合条件的朋友个别发送正式通知。"],
  ["可以保留现在的所属球队参加吗？", "可以。球员可以在保留现所属球队的情况下考虑参加。也欢迎以球队为单位参加，以及以教练、协办者身份参与。各身份的登记方式请查看意向登记页面。"],
  ["请告诉我对象年龄。", "对象为U13世代，以2014年出生的球员为中心。国内外育成年龄段的球员均可参加。年龄、男女构成与对阵条件的详情，将在与参赛球队调整后确定。"],
] as const;

export default function FukuokaGlobalYouthCupPageZhCn() {
  return (
    <SiteFrame locale="zh-cn" languagePage="schedule">
      <main className={styles.wrap}>
        {/* ===== 主视觉 ===== */}
        <header className={styles.hero}>
          <div className={styles.heroHead}>
            <div className={styles.plate}>
              <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={92} height={141} priority />
            </div>
            <div>
              <p className={styles.kicker}><Link href="/zh-cn/schedule">← 活动日程</Link></p>
              <p className={styles.eyebrow}>RBA UNITED ／ JAPAN × PHILIPPINES ／ 2027</p>
              <h1>RBA FUKUOKA<br />GLOBAL YOUTH CUP 2027<span className={styles.kasho}>（暂定名称）</span></h1>
              <p className={styles.heroSub}>从福冈，连接世界。<br />与同龄人相遇、挑战的育成两日。</p>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/rba-court-hero.png" alt="在RBA训练营中打球的育成年龄段球员们" width={1672} height={941} priority />
          </div>
          <dl className={styles.facts}>
            <div><dt>举办日期</dt><dd>2027年4月24日（周六）・25日（周日）</dd></div>
            <div><dt>会场</dt><dd>福冈・宗像地区协调中</dd></div>
            <div><dt>对象</dt><dd>U13（以2014年出生为中心）</dd></div>
            <div><dt>规模</dt><dd>目标8支球队・球员约84〜112名</dd></div>
          </dl>
          <p className={styles.heroNote}>4月23日（周五），我们也希望举办交流练习・友谊赛（预定・协调中）。</p>
          <p className={styles.ctaBand}>参加・合作意向登记受理中（免费）</p>
        </header>

        {/* ===== 关于大会 ===== */}
        <section className={styles.section} aria-labelledby="about-title">
          <p className={styles.label}>ABOUT</p>
          <h2 id="about-title">为育成而办的国际交流大会。</h2>
          <p>
            RBA FUKUOKA GLOBAL YOUTH CUP 2027（暂定名称），是由 Riot Basketball Academy（RBA）在福冈主办的 U13 世代国际交流大会。
            让国内外育成年龄段的球员站上同一块球场，打造通过比赛与交流互相学习的场所。
          </p>
          <p>
            本大会是<strong>育成型友谊大会</strong>，不以胜负为唯一目的。为所有参赛球员准备上场机会，
            把与第一次相遇的对手的交锋、与第一次并肩的队友的配合，全部化为成长的养分。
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
            <Image src="/journal/rba-united-yaima-cup-2026.jpg" alt="在RBA UNITED青少年杯赛中打球的球员们" width={1200} height={800} />
            <Image src="/media/shizugawa-2026/team.webp" alt="参加RBA育成集训的球员们合影" width={1200} height={800} />
          </div>
          <p className={styles.caption}>照片：RBA育成项目・国际交流的场景</p>
        </section>

        {/* ===== 国际交流 ===== */}
        <section className={styles.dark} aria-labelledby="intl-title">
          <p className={styles.labelLight}>INTERNATIONAL EXCHANGE</p>
          <h2 id="intl-title">海那边的同龄人，<br />将来到福冈。</h2>
          <p>
            本大会计划邀请菲律宾U13球队（2014年出生）来日参加交流。
            与平时无缘相遇的海外同龄人交手与交流，对球员们来说，不仅关乎篮球技术的提升，
            也是培养跨越语言与文化去传达、去接纳的能力的机会。
          </p>
          <p>
            以8支球队、球员约84〜112名的规模为目标，打造国内球队与球员和海外球队在同一块球场互相学习的两天。
          </p>
        </section>

        {/* ===== 日程 ===== */}
        <section className={styles.section} aria-labelledby="days-title">
          <p className={styles.label}>SCHEDULE</p>
          <h2 id="days-title">三天流程（预定）</h2>
          <div className={styles.dayList}>
            {days.map((d) => (
              <article className={styles.day} key={d.date}>
                <p className={styles.dayMeta}>{d.date} ／ {d.tag}</p>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>每天的开始・结束时间、对阵安排与集合地点，将在会场确定后通知。日程与内容可能在调整过程中变更。</p>
        </section>

        {/* ===== 意向登记 ===== */}
        <section id="entry" className={styles.entry} aria-labelledby="entry-title">
          <p className={styles.label}>INTEREST REGISTRATION</p>
          <h2 id="entry-title">先从免费意向登记开始。</h2>
          <p>
            目前正在受理希望参加・合作朋友的<strong>意向登记（免费）</strong>。
            登记并不意味着参加确定，也不会产生付款。
          </p>
          <p>
            会场确定、正式参加条件齐备后，我们会向已登记的朋友<strong>以书面形式通知</strong>。
            请在确认内容后，再判断是否正式报名。
          </p>
          <ul className={styles.steps}>
            <li>免费登记参加・合作意向（仅需家长・成年人的联系方式）</li>
            <li>RBA调整人数、需求、会场与接待条件</li>
            <li>正式条件确定后，向符合条件的朋友个别通知</li>
            <li>确认内容与条件后进入正式报名（现阶段无结算）</li>
          </ul>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href={INTEREST_FORM} target="_blank" rel="noopener noreferrer" data-growth-id="fukuoka-cup-interest-form">免费意向登记表单 →</a>
            <Link className={styles.ctaGhost} href={INTEREST_PAGE}>按球员・球队・协办者身份的登记说明（日文） →</Link>
          </div>
          <p className={styles.note}>登记并不保证参加或出场。在收到正式确认通知前，请勿预订不可退款的交通与住宿。此阶段不需要未成年人的姓名、详细出生日期、健康信息与照片。</p>
        </section>

        {/* ===== FAQ・指南 ===== */}
        <section className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title">常见问题</h2>
          <div className={styles.faq}>
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          <nav className={styles.links} aria-label="相关页面">
            <Link href={INTEREST_PAGE}>福冈U13国际交流 意向登记页面（日文）</Link>
            <Link href="/zh-cn/united">RBA UNITED</Link>
            <Link href="/zh-cn/schedule">活动日程</Link>
            <Link href="/zh-cn/policies">安全・参加方针</Link>
          </nav>
          <p>咨询　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
          <p className={styles.sign}><strong>育成，有品格。可能，有自由。</strong><br />MORE THAN BASKETBALL.</p>
        </section>

        <MobileCtaBar note="福冈 U13国际交流大会｜4/24（周六）・25（周日）" label="免费意向登记" href="#entry" />
      </main>
    </SiteFrame>
  );
}
