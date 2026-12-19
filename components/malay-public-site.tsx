import Image from "next/image";
import Link from "next/link";
import {DocumentLanguage} from "./document-language";
import {malayPages,type MalayLink,type MalayPage} from "@/lib/malay-public-pages";
import styles from "./malay-public-site.module.css";
const nav=[["Program","/ms/opportunities"],["Jadual","/ms/schedule"],["Yuran","/ms/services"],["Antarabangsa","/ms/international"],["Hubungi","/ms/contact"]] as const;
const languages=[["English","/","en"],["日本語","/ja","ja"],["繁中","/zh-tw","zh-Hant-TW"],["한국어","/ko","ko"],["Bahasa Melayu","/ms","ms"]] as const;
const wa="https://wa.me/818032483703?text="+encodeURIComponent("Salam RBA, saya ingin bertanya tentang program bola keranjang atau kerjasama di Malaysia.");
function Action({link}:{link:MalayLink}){return <a className={styles.action} href={link.href}>{link.label}{link.language&&<span className={styles.lang}> ({link.language})</span>} <span aria-hidden="true">↗</span></a>;}
export function MalayPublicSite({page,override,children}:{page:string;override?:MalayPage;children?:React.ReactNode}){const data=override??malayPages[page];return <div lang="ms" className={styles.shell}><DocumentLanguage language="ms"/>
 <a className={styles.skip} href="#ms-main">Langkau ke kandungan</a>
 <header className={styles.header}><Link className={styles.brand} href="/ms"><Image src="/rba-logo-original.jpg" width={42} height={58} alt="Logo RBA" priority/><span>RIOT BASKETBALL<br/>ACADEMY</span></Link><nav aria-label="Navigasi utama" className={styles.nav}>{nav.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav><a className={styles.contact} href={wa}>WhatsApp ↗</a></header>
 <nav className={styles.languages} aria-label="Pilihan bahasa">{languages.map(([label,href,lang])=><a key={lang} href={(page==="registration"||page==="cancellation")?href.replace(/\/$/,"")+"/"+page:href} hrefLang={lang} lang={lang} aria-current={lang==="ms"?"true":undefined}>{label}</a>)}</nav>
 <main id="ms-main">{children??<><section className={styles.hero}><div><p className={styles.kicker}>{data.eyebrow}</p><h1>{data.title}</h1><p className={styles.intro}>{data.intro}</p><Action link={data.primary}/></div><Image className={styles.heroImage} src="/rba-court-hero.png" alt="Gelanggang bola keranjang dalaman" width={832} height={468} sizes="(max-width: 800px) 100vw, 45vw"/></section>
 <section className={styles.cards} aria-label="Maklumat program">{data.sections.map((s,i)=><article key={s.title}><p className={styles.index}>{String(i+1).padStart(2,"0")} / RBA</p><h2>{s.title}</h2><p>{s.body}</p>{s.links?.map(l=><Action key={l.href} link={l}/>)}</article>)}</section>
 </>}<aside className={styles.notice}><strong>Maklumat dan bahasa</strong><p>Halaman ini menyediakan panduan Bahasa Melayu. Pautan yang ditandakan English atau bahasa Jepun menuju kepada kandungan rasmi dalam bahasa tersebut. Semak syarat program terkini sebelum mendaftar atau membuat pembayaran. Tiada pembayaran dibuat melalui halaman panduan ini.</p><Link href="/ms/payments">Panduan pembayaran →</Link></aside></main>
 <footer className={styles.footer}><div><strong>RIOT BASKETBALL ACADEMY</strong><p>Sendai, Jepun · Malaysia × Asia</p><p>© 2026 Riot Basketball Academy</p></div><div><Link href="/ms/about">Mengenai RBA</Link><Link href="/ms/partners">Kerjasama</Link><Link href="/ms/policies">Privasi dan keselamatan</Link><Link href="/ms/payments">Pendaftaran dan pembayaran</Link></div><div><a href={wa}>WhatsApp</a><a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a><Link href="/ms/contact">Hubungi RBA</Link></div></footer>
 </div>;}
