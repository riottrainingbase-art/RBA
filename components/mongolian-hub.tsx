import Image from "next/image";
import Link from "next/link";
import { DocumentLanguage } from "./document-language";
import styles from "./mongolian-hub.module.css";

/**
 * Lightweight shell for the Mongolian international hub.
 * The site's Locale system covers en / ja / zh-tw / ko (plus the Malay guide
 * pages and the Simplified Chinese hub); Mongolian is served on this hub only,
 * in the same shell grammar as the Simplified Chinese hub, until a full mn
 * locale is justified. The notice below deliberately makes no promise of a
 * reply in Mongolian — RBA's stated enquiry languages stay as published.
 */
const languages = [
  ["English", "/international", "en"],
  ["日本語", "/ja/international", "ja"],
  ["繁體中文", "/zh-tw/international", "zh-Hant-TW"],
  ["한국어", "/ko/international", "ko"],
  ["简体中文", "/zh-cn/international", "zh-Hans"],
  ["Монгол", "/mn/international", "mn"],
  ["Bahasa Melayu", "/ms/international", "ms"],
] as const;
const teamForm = "https://form.jotform.com/263084520901047";
const wa = "https://wa.me/818032483703?text=" + encodeURIComponent("Сайн байна уу, RBA-ийн Япон дахь сагсан бөмбөгийн солилцооны талаар асуух зүйл байна. Байгууллага, насны ангилал, хүссэн огноо, зорилгоо бичье:");

export function MongolianHub({ children, bare = false }: { children: React.ReactNode; bare?: boolean }) {
  return (
    <div lang="mn" className={styles.shell}>
      <DocumentLanguage language="mn" />
      <a className={styles.skip} href="#mn-main">Үндсэн агуулга руу очих</a>
      <header className={styles.header}>
        <Link className={styles.brand} href="/mn/international">
          <Image src="/rba-logo-original.jpg" width={42} height={58} alt="RBA лого" priority />
          <span>RIOT BASKETBALL<br />ACADEMY</span>
        </Link>
        <nav aria-label="Бусад хэлний хувилбарууд" className={styles.nav}>
          <a href="/international">English</a>
          <a href="/zh-cn/international">简体中文</a>
          <a href={wa} target="_blank" rel="noreferrer">WhatsApp-аар асуух</a>
        </nav>
        <a className={styles.contact} href={teamForm} target="_blank" rel="noopener noreferrer">Багийн санал хүсэх ↗</a>
      </header>
      <nav className={styles.languages} aria-label="Хэл сонгох">
        {languages.map(([label, href, lang]) => (
          <a key={lang} href={href} hrefLang={lang} lang={lang} aria-current={lang === "mn" ? "true" : undefined}>{label}</a>
        ))}
      </nav>
      <main id="mn-main">
        {bare ? <div className={styles.layer}>{children}</div> : (<>
        <section className={`${styles.hero} rba-brand-split-hero`}>
          <div className="rba-brand-hero-copy">
            <p className="rba-brand-hero-kicker">RBA INTERNATIONAL · Япон × Ази</p>
            <h1>Боломжид хил хязгаар байхгүй.</h1>
            <p className="rba-brand-hero-lead">Riot Basketball Academy (RBA) нь гадаадын багууд, сургуулиуд, сагсан бөмбөгийн академиуд болон дасгалжуулагчдад зориулан тодорхой суралцах зорилготой Япон дахь солилцоог зохион байгуулдаг. Энэ хуудсанд 2027 оны хүлээн авах хугацаа, нийтлэгдсэн төлбөр, зах зээлийн лавлагаа болон дэлгэрэнгүй нөхцөл — төлбөр, буцаан олголт, даатгал, харгалзалтын зохицуулалт — ийг монгол хэлээр бүрэн тайлбарласан бөгөөд бүгдийг таны амлалт өгөхөөс өмнө бичсэн.</p>
            <a className={styles.action} href={teamForm} target="_blank" rel="noopener noreferrer">Багийн санал хүсэх (үнэгүй зөвлөгөө)<span aria-hidden="true">↗</span></a>
            <a className={styles.actionGhost} href="#mn-conditions">Эхлээд дэлгэрэнгүй нөхцөл, төлбөрийг харах ↓</a>
          </div>
        <div className="rba-brand-hero-photo"><Image src="/rba-court-hero.png" alt="Сагсан бөмбөгийн заал" width={832} height={468} sizes="(max-width: 800px) 100vw, 45vw"/></div>
        </section>
        <div id="mn-conditions" className={styles.layer}>{children}</div>
        <aside className={styles.notice}>
          <strong>Энэ хуудас болон хэлний тухай</strong>
          <p>Энэ хуудас нь RBA-ийн олон улсын хүлээн авалтын төвийн монгол хувилбар юм. RBA-ийн албан ёсны вэбсайтын бүрэн агуулга одоогоор англи, япон, уламжлалт хятад, солонгос болон хялбаршуулсан хятад хэлээр гардаг; энэ хуудасны хүлээн авах нөхцөл, төлбөр, буцаан олголтын стандарт нь хэл бүрд ижил бөгөөд ялгаатай биш. Аливаа хөтөлбөрийн албан ёсны нөхцөл нь хоёр тал баталгаажуулсан бичгэн үнийн саналаар тодорхойлогдоно.</p>
          <a href="/international">Олон улсын төв (англи) →</a>
        </aside>
        </>)}
      </main>
      <footer className={styles.footer}>
        <div>
          <strong>RIOT BASKETBALL ACADEMY</strong>
          <p>Япон · Сэндай</p>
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
          <a href={teamForm} target="_blank" rel="noopener noreferrer">Багийн саналын маягт</a>
        </div>
      </footer>
    </div>
  );
}
