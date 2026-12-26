import Image from "next/image";
import Link from "next/link";
import { DocumentLanguage } from "./document-language";
import styles from "./india-hub.module.css";

/**
 * Lightweight shell for the India page of the international hub.
 * The site's Locale system covers en / ja / zh-tw / ko (plus the Malay guide
 * pages and the zh-cn / mn hubs); India is served as an English country page
 * under the English hub (/international/india), in the same shell grammar as
 * the Simplified Chinese and Mongolian hubs, until a dedicated India section
 * is justified. Facts, fees and conditions are identical to every other
 * language version — the only published rate is the Kanzaki camp's
 * USD 219 / USD 129; everything else is a written quotation. No Indian
 * partner is named and no India-specific date or price is promised: the one
 * evidenced India link is the online shooting clinic run with Ek Bball India
 * on 25 November 2026 (RBA's own clinic programme record).
 */
const languages = [
  ["English", "/international", "en"],
  ["日本語", "/ja/international", "ja"],
  ["繁體中文", "/zh-tw/international", "zh-Hant-TW"],
  ["한국어", "/ko/international", "ko"],
  ["简体中文", "/zh-cn/international", "zh-Hans"],
  ["Монгол", "/mn/international", "mn"],
] as const;
const teamForm = "https://form.jotform.com/263084520901047";
const enquiryForm = "https://form.typeform.com/to/n2R1ELcV";
const manualPdf = "/files/rba-hosting-manual-en.pdf";
const wa = "https://wa.me/818032483703?text=" + encodeURIComponent("Hello, I would like to ask about RBA's Japan basketball exchange for a team from India. Our organisation, age group, preferred dates and purpose are:");

export function IndiaHub({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en" className={styles.shell}>
      <DocumentLanguage language="en" />
      <a className={styles.skip} href="#india-main">Skip to main content</a>
      <header className={styles.header}>
        <Link className={styles.brand} href="/international/india">
          <Image src="/rba-logo-original.jpg" width={42} height={58} alt="RBA logo" priority />
          <span>RIOT BASKETBALL<br />ACADEMY</span>
        </Link>
        <nav aria-label="Other language versions" className={styles.nav}>
          <a href="/international">International hub</a>
          <a href="/ja/international">日本語</a>
          <a href={wa} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
        </nav>
        <a className={styles.contact} href={teamForm} target="_blank" rel="noopener noreferrer">Request a team proposal ↗</a>
      </header>
      <nav className={styles.languages} aria-label="Language versions">
        {languages.map(([label, href, lang]) => (
          <a key={lang} href={href} hrefLang={lang} lang={lang}>{label}</a>
        ))}
      </nav>
      <main id="india-main">
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>RBA INTERNATIONAL · JAPAN × INDIA</p>
            <h1>Potential has no borders.</h1>
            <p className={styles.intro}>Riot Basketball Academy (RBA) designs Japan exchanges with a clear learning purpose for overseas teams, schools, academies and coaches. This page is written for Indian schools, basketball academies and sports-tour operators: the 2027 hosting windows, the one published fee, market references, and the full conditions — payment, refunds, insurance and supervision — stated before you commit to anything.</p>
            <a className={styles.action} href={teamForm} target="_blank" rel="noopener noreferrer">Request a team proposal (free consultation)<span aria-hidden="true">↗</span></a>
            <a className={styles.actionGhost} href="#india-conditions">See the full conditions and fees first ↓</a>
          </div>
          <Image className={styles.heroImage} src="/rba-court-hero.png" alt="Indoor basketball court in Japan" width={832} height={468} sizes="(max-width: 800px) 100vw, 45vw" />
        </section>
        <section className={styles.indiaBand} aria-label="For Indian teams">
          <div className={styles.indiaInner}>
            <p className={styles.kicker}>FOR INDIA</p>
            <h2>Built for Indian schools, academies and tour partners</h2>
            <p className={styles.indiaLead}>RBA is based in Sendai, northern Japan, and hosts youth teams from across Asia. For an Indian group, the shape is simple: your players train with RBA coaches, practise and play against Japanese school and club teams at a matched level, and go home with a development experience — not a sightseeing package with basketball attached.</p>
            <div className={styles.indiaGrid}>
              <article>
                <h3>The link has already started</h3>
                <p>On 25 November 2026, RBA ran an online shooting clinic in partnership with Ek Bball India — the first direct coaching session between RBA and Indian players. Hosting in Japan is the in-person next step, and RBA coaches have already delivered clinics in Taipei, Penang and Kuala Lumpur.</p>
              </article>
              <article>
                <h3>Sendai base, Japanese opponents</h3>
                <p>Training is led by RBA coaches at RBA&apos;s Sendai base and partner venues, built around the foundations of the modern game — stopping, reading, choosing and spacing. Joint practices and friendly games are arranged with Japanese school and club teams at your age group and level, and confirmed in writing before you commit.</p>
              </article>
              <article>
                <h3>How the trip comes together</h3>
                <p>RBA leads the basketball programme and the sporting coordination. Flights, accommodation and the visa process are arranged by your team or your tour operator; RBA issues the Japanese-side documents your group needs for its visa applications — invitation letter and programme documentation — as part of the hosting arrangement.</p>
              </article>
            </div>
          </div>
        </section>
        <div id="india-conditions" className={styles.layer}>{children}</div>
        <section className={styles.indiaBand} aria-label="Hosting manual and quick enquiry">
          <div className={styles.indiaInner}>
            <p className={styles.kicker}>BEFORE YOU ENQUIRE</p>
            <h2>See how a visit works — then ask in two minutes</h2>
            <p className={styles.indiaLead}>The hosting manual walks through what RBA arranges for visiting teams, the steps from first enquiry to arrival, what your side prepares, and how payment and cancellations work. If the shape fits, the quick enquiry form is the fastest way to start — a few fields, no commitment.</p>
            <div className={styles.indiaGrid}>
              <article>
                <h3>Hosting manual (PDF)</h3>
                <p>How a visit to Japan works: RBA&apos;s hosting coverage, the enquiry-to-arrival flow, a sample day, the division of roles, arrival guidance, payment and refund terms, and FAQs.</p>
                <p><a href={manualPdf} target="_blank" rel="noopener noreferrer">Hosting manual — how a visit to Japan works (PDF) ↗</a></p>
              </article>
              <article>
                <h3>Quick enquiry form</h3>
                <p>Tell us your organisation, country, group size, age group and preferred dates. RBA replies by email and, once the shape is clear, issues a written quotation — nothing is charged at this stage.</p>
                <p><a href={enquiryForm} target="_blank" rel="noopener noreferrer">Start a quick enquiry ↗</a></p>
              </article>
            </div>
          </div>
        </section>
        <aside className={styles.notice}>
          <strong>About this page</strong>
          <p>This page is the India page of RBA&apos;s international hosting hub. The full RBA website is published in English, Japanese, Traditional Chinese and Korean, with hub pages in Simplified Chinese and Mongolian; the hosting conditions, fees and refund standards on this page are identical in every language. The formal terms of any programme are set by the written quotation both sides confirm.</p>
          <a href="/international">Go to the international hub (English) →</a>
        </aside>
      </main>
      <footer className={styles.footer}>
        <div>
          <strong>RIOT BASKETBALL ACADEMY</strong>
          <p>Sendai, Japan</p>
          <p>© 2026 Riot Basketball Academy</p>
        </div>
        <div>
          <a href="/international">International (English)</a>
          <a href="/ja/international">国際交流（日本語）</a>
          <a href="/zh-tw/international">國際交流（繁體中文）</a>
          <a href="/ko/international">국제 교류 (한국어)</a>
          <a href="/zh-cn/international">赴日接待（简体中文）</a>
        </div>
        <div>
          <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a>
          <a href={teamForm} target="_blank" rel="noopener noreferrer">Team proposal form</a>
        </div>
      </footer>
    </div>
  );
}
