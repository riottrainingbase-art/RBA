import Image from "next/image";
import Link from "next/link";
import { type ReactNode } from "react";
import { chinaArticlePath, chinaArticles, type ChinaArticle } from "@/lib/china-journal";
import styles from "./china-editorial.module.css";

const officialTeamForm = "https://form.jotform.com/263084520901047";
const officialContactForm = "https://form.jotform.com/262590542634055";
const email = "riot.training.base@gmail.com";
export function ChinaShell({children, page}:{children:ReactNode;page:"home"|"journal"|"article"}) {
  return <div lang="zh-Hans" className={styles.shell}>
    <a href="#cn-main" className={styles.skip}>跳至主要内容</a>
    <header className={styles.header}>
      <Link href="/zh-cn" className={styles.brand}><Image src="/rba-logo-original.jpg" alt="RBA 标志" width={42} height={58}/><span>RIOT BASKETBALL<br/>ACADEMY</span></Link>
      <nav className={styles.nav} aria-label="主导航">
        <Link aria-current={page==="home"?"page":undefined} href="/zh-cn">首页</Link>
        <Link aria-current={page==="journal"?"page":undefined} href="/zh-cn/journal">育成专栏</Link>
        <Link href="/zh-cn/international">赴日篮球交流</Link>
        <a href="#cn-contact">联系RBA</a>
      </nav>
    </header>
    <nav className={styles.languages} aria-label="语言选择">
      <Link href="/zh-cn" hrefLang="zh-Hans" lang="zh-Hans" aria-current="true">简体中文</Link>
      <Link href="/zh-tw" hrefLang="zh-Hant-TW" lang="zh-Hant-TW">繁體中文完整網站</Link>
      <Link href="/ja" hrefLang="ja" lang="ja">日本語</Link><Link href="/" hrefLang="en" lang="en">English</Link>
    </nav>
    <main id="cn-main">{children}</main>
    <footer className={styles.footer}><div><strong>Riot Basketball Academy</strong><p>MORE THAN BASKETBALL.</p><p>日本 · 仙台</p></div><nav aria-label="页脚导航"><Link href="/zh-cn/international">国际交流</Link><Link href="/zh-cn/journal">育成专栏</Link><a href={"mailto:"+email}>电子邮件</a><Link href="/ja/privacy">隐私政策（日文）</Link></nav></footer>
  </div>
}
export function ChinaContact() {
  return <section id="cn-contact" className={styles.contact}>
    <h2>联系RBA</h2>
    <p>球队、学校和篮球机构可以先提供年龄段、预计球员与带队成人的人数、所在城市、日期范围及交流目标。初次咨询不需要发送未成年人的证件、照片或健康记录。请由成年代表联系。</p>
    <Link className={styles.button} href="/zh-cn/international">查看赴日交流条件</Link>
    <a className={styles.button} href={officialTeamForm} target="_blank" rel="noopener noreferrer">球队策划咨询表 ↗</a>
    <a className={styles.button} href={officialContactForm} target="_blank" rel="noopener noreferrer">一般咨询表 ↗</a>
    <p>咨询不代表预订成功。具体日期、服务范围及费用以正式书面确认的内容为准。表单为现有外部服务；如无法打开，可尝试邮件咨询（实际送达须确认）。</p>
    <a href={"mailto:"+email}>{email}</a>
  </section>
}
function ArticleCards({articles=chinaArticles}:{articles?:ChinaArticle[]}) {
  return <div className={styles.grid}>{articles.map(a=><article key={a.slug} className={styles.card}><p className={styles.category}>{a.category} · 免费阅读</p><h3>{a.title}</h3><p>{a.description}</p><Link href={chinaArticlePath(a.slug)}>阅读全文 →</Link></article>)}</div>
}
export function ChinaHome() {
  return <ChinaShell page="home">
    <section className={styles.hero}><p className={styles.eyebrow}>RBA · 日本青少年篮球培养与教练教育</p><h1>让孩子学会打球，而不只是赢球。</h1><p className={styles.intro}>Riot Basketball Academy（RBA）关注球员的长期发展。训练不仅要提高技术，也要让孩子读懂比赛、主动做出判断，并在新的环境中运用所学。</p><Link className={styles.buttonLight} href="/zh-cn/journal">阅读育成专栏</Link><Link className={styles.buttonLight} href="/zh-cn/international">了解赴日篮球交流</Link></section>
    <div className={styles.main}><h2>从你关心的问题开始</h2><p className={styles.lead}>家长、教练和球队都可以从这里找到适合自己的内容。我们把指导资料、研究结果和RBA的实践建议明确区分。</p><ArticleCards/>
      <section className={styles.contact}><h2>教练学习与国际交流</h2><p>想了解如何设计训练、观察球员的决策，以及评估学习效果？先阅读免费的简体中文专栏。现有D-HUB教练教育的详细内容及会员条件请查看官方日文页面；并不提供未确认的中文会员课程。</p><Link href="/ja/d-hub/coaches">D-HUB 教练教育（日文） ↗</Link><p>球队赴日训练、友谊赛及教练交流，以实际场地、对手、日期和书面报价为准。我们欢迎先沟通目标与需要。</p><Link href="/zh-cn/international">赴日交流详细说明（简体中文） →</Link></section>
      <ChinaContact/>
    </div>
  </ChinaShell>
}
export function ChinaJournal() {
  return <ChinaShell page="journal"><section className={styles.hero}><p className={styles.eyebrow}>RBA JOURNAL · 简体中文</p><h1>真正的培养，发生在每一次选择中。</h1><p className={styles.intro}>围绕青少年篮球训练、教练教育、家长选择及日本交流的原创免费文章。</p></section><div className={styles.main}><h2>最新文章</h2><ArticleCards/><ChinaContact/></div></ChinaShell>
}
function Inline({value}:{value:string}) {
  return <>{value.split(/(https:\/\/[^\s，。；！？（）]+)(?=$|[\s，。；！？（）])/g).map((piece,i)=>piece.startsWith("https://")?<a href={piece} key={i} target="_blank" rel="noopener noreferrer">{piece}</a>:piece)}</>
}
function renderBody(body:string) {
  // Trusted static article text only; no unsafe raw HTML or runtime Markdown packages.
  return body.trim().split(/\n\s*\n/).map((block,i)=>{
    const lines=block.trim().split("\n");
    if(lines.length===1&&block.startsWith("### "))return <h3 key={i}>{block.slice(4)}</h3>;
    if(lines.length===1&&block.startsWith("## "))return <h2 key={i}>{block.slice(3)}</h2>;
    if(lines.every(line=>line.startsWith("- ")))return <ul key={i}>{lines.map((line,j)=><li key={j}><Inline value={line.slice(2)}/></li>)}</ul>;
    if(lines.length>=3&&lines.every(line=>line.startsWith("|"))&&/^\|[\s:|-]+\|$/.test(lines[1])){
      const cells=(line:string)=>line.replace(/^\||\|$/g,"").split("|").map(x=>x.trim());
      return <div className={styles.tableWrap} key={i}><table><thead><tr>{cells(lines[0]).map((cell,j)=><th key={j} scope="col">{cell}</th>)}</tr></thead><tbody>{lines.slice(2).map((line,j)=><tr key={j}>{cells(line).map((cell,k)=><td key={k}><Inline value={cell}/></td>)}</tr>)}</tbody></table></div>
    }
    return <p key={i}><Inline value={block}/></p>;
  });
}
export function ChinaArticleView({article}:{article:ChinaArticle}) {
  return <ChinaShell page="article"><div className={styles.main}><Link className={styles.back} href="/zh-cn/journal">← 返回育成专栏</Link>
    <article className={styles.article}><p className={styles.categoryLine}>{article.category} · RBA JOURNAL</p><h1>{article.title}</h1><p className={styles.label}>Riot Basketball Academy</p>{renderBody(article.body)}<p><strong>MORE THAN BASKETBALL.</strong></p></article>
    <section className={styles.related}><h2>延伸阅读</h2>{article.related.map(r=><a href={r.href} key={r.href}>{r.label} →</a>)}{chinaArticles.filter(a=>a.slug!==article.slug).map(a=><Link href={chinaArticlePath(a.slug)} key={a.slug}>{a.title} →</Link>)}</section>
    <ChinaContact/>
  </div></ChinaShell>
}
