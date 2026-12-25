import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import styles from "./field-insight.module.css";

const canonical = "https://riotbasketballacademy.com/international/field-insight";
const title = "RBA FIELD INSIGHT | Japan sports market research";
const description = "Coach-led market readiness research for overseas sports technology and youth development businesses exploring Japan. Request a scoped business quotation.";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", siteName: "Riot Basketball Academy", images: [{ url: "/rba-court-hero.png" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/rba-court-hero.png"] },
};

const email = "riot.training.base@gmail.com";
const makeEnquiry = (service: string) => `mailto:${email}?subject=${encodeURIComponent("RBA FIELD INSIGHT | " + service)}&body=${encodeURIComponent("Hello RBA,\n\nCompany and website:\nProduct or service:\nTarget customers in Japan:\nExisting Japan partners (if any):\nDesired timeline:\nIndicative budget (JPY or other currency):\nQuestions or objectives:\n\nPlease do not include personal information about athletes or children.\n")}`;
const offers = [
  { name: "Readiness Sprint", price: "¥99,000", term: "10 business days", intro: "Understand the segment before investing in Japan.", items: ["Up to 5 public competitor comparisons", "Up to 10 publicly listed organisations to investigate", "Buyer, language and adoption barriers", "English decision brief and 30-minute review"], cta: "Enquire about the Sprint" },
  { name: "Validation & Launch Plan", price: "¥198,000", term: "15 business days", intro: "Build a practical route from research to a considered launch.", items: ["Up to 8 alternative solutions and 20 public organisation prospects", "Japanese / English outreach-material draft", "90-day action plan and decision checkpoints", "English report and 60-minute review"], cta: "Enquire about a Launch Plan" },
  { name: "Japan Desk", price: "¥250,000", term: "per month · up to 18 hours", intro: "Continue with a defined local advisory scope after the initial project.", items: ["Monthly market and opportunity review", "Up to 10 public organisations reviewed per agreed month", "Light improvements to agreed materials", "Monthly discussion and written progress summary"], cta: "Discuss Japan Desk" },
];
const steps = [
  ["Share your product", "Describe your company, product, intended customer segment, current Japan partners, timing and budget."],
  ["Agree the work", "We confirm the scope, deliverables, applicable tax, legal contracting party, timing, and responsibilities in a written quotation."],
  ["Confirm payment", "After written acceptance, invoicing and full prepayment, work begins once the required materials and available funds are confirmed."],
  ["Get a decision brief", "Receive the agreed research, review its findings, and decide the next step. Further assignments need a separate agreement."],
];
const faq = [
  ["Do you promise introductions or sales?", "No. Our initial work is desk research and advisory. Any outreach, introductions, commercial representation or field trial would be a separate scope, with necessary permissions. No business outcome is guaranteed."],
  ["What is included in the price?", "The prices are indicative JPY professional-fee starting points before applicable taxes. The written quotation will set out the final scope, timing, tax and terms. Travel, equipment, translation beyond the agreed materials and third-party costs are excluded unless separately approved."],
  ["Do you need athlete data?", "No. The initial research uses public information and product materials you are authorised to share. Do not send information identifying children, athlete footage, health data, or contact lists."],
  ["What if we already have a Japan partner?", "Please tell us before engagement. We respect existing rights and distribution arrangements. Any work must complement the current relationship and avoid duplication."],
  ["Can we start with an actual demonstration or paid trial?", "A real demonstration may be discussed only after defining the scope, permissions, safeguarding and operational responsibilities. Feasibility and pricing are assessed separately."],
];

export default function FieldInsightPage() {
  return <SiteFrame locale="en" languagePage="international">
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="field-insight-title">
        <div className={styles.heroCopy}>
          <a className={styles.back} href="/international">← RBA International</a>
          <p className={styles.label}>RBA FIELD INSIGHT</p>
          <h1 id="field-insight-title">Understand Japan.<br/>Before you launch.</h1>
          <p className={styles.lead}>Practical, coach-led market research for sports technology and youth development businesses exploring the Japanese market.</p>
          <div className={styles.actions}><a className={styles.primary} href="#enquiry">Request a quotation <span aria-hidden="true">↗</span></a><a className={styles.secondary} href="#services">Explore services</a></div>
          <p className={styles.heroNote}>Based in Japan · English deliverables · Scoped business engagements</p>
        </div>
        <div className={styles.heroVisual} role="img" aria-label="Indoor basketball court">
          <div className={styles.visualCaption}><strong>Built around the realities of the gym.</strong><span>Riot Basketball Academy</span></div>
        </div>
      </section>
      <section className={styles.market} aria-labelledby="market-title">
        <div><p className={styles.label}>The market</p><h2 id="market-title">Look beyond the headline numbers.</h2><p>Japan has an established basketball community, but adoption depends on local purchasing, language, facilities, workflow and trust. We combine public evidence with RBA’s coaching and programme-operations perspective.</p></div>
        <div className={styles.stats}><div><strong>582,670</strong><span>Registered competitors, excluding 3×3</span></div><div><strong>33,386</strong><span>Affiliated teams</span></div><p className={styles.source}>2025 JBA registration figures. These are participation indicators, not estimated customers or guaranteed market demand. <a href="https://www.japanbasketball.jp/jba/data/enrollment/">Source: Japan Basketball Association</a>.</p></div>
      </section>
      <section className={styles.services} id="services" aria-labelledby="services-title">
        <p className={styles.label}>Services</p><h2 id="services-title">Choose the right starting point.</h2><p className={styles.intro}>One product, one defined Japanese market segment. We start with evidence and a practical next-step recommendation, not a promise to sell.</p>
        <div className={styles.offerGrid}>{offers.map((offer, i) => <article className={`${styles.offer} ${i===0 ? styles.featured : ""}`} key={offer.name}>
          <h3>{offer.name}</h3><div className={styles.price}>{offer.price}</div><p className={styles.term}>{offer.term}</p><p>{offer.intro}</p>
          <ul>{offer.items.map(item => <li key={item}>{item}</li>)}</ul><a className={styles.offerCta} href={makeEnquiry(offer.name)}>{offer.cta} <span aria-hidden="true">↗</span></a>
        </article>)}</div>
        <p className={styles.source}>Indicative fees in JPY, before applicable taxes. The final quotation and timing depend on scope, available information, capacity and written agreement. Shortlists use public sources; they are not guaranteed sales leads or introductions.</p>
      </section>
      <section className={styles.fit} aria-labelledby="fit-title"><div><p className={styles.label}>Who we work with</p><h2 id="fit-title">Sports businesses with a real product and a clear question.</h2></div><div className={styles.fitList}><article><h3>Sports technology</h3><p>Coaching platforms, video analysis, training tools and competition operations.</p></article><article><h3>Education & development</h3><p>Coach learning, academy services and youth development products.</p></article><article><h3>Trade programmes</h3><p>Accelerators and business missions that need independently scoped follow-up work on distinct products.</p></article></div></section>
      <section className={styles.process} aria-labelledby="process-title"><p className={styles.label}>From enquiry to delivery</p><h2 id="process-title">A clear engagement, from day one.</h2><ol>{steps.map(([heading, body],i)=><li key={heading}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span><div><h3>{heading}</h3><p>{body}</p></div></li>)}</ol></section>
      <section className={styles.faq} aria-labelledby="faq-title"><p className={styles.label}>Questions</p><h2 id="faq-title">Before we get started.</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
      <section className={styles.enquiry} id="enquiry" aria-labelledby="enquiry-title"><div><p className={styles.label}>Business enquiries</p><h2 id="enquiry-title">Let’s discuss your Japan question.</h2><p>Share your product, objective, current partners and expected timing. An enquiry is free and does not create an order, obligation, fee or reservation.</p></div><div className={styles.enquiryBox}><h3>Request a scoped quotation</h3><p>The button opens your email app with a prepared business enquiry. Please use your company email address and send only business information.</p><a className={styles.primary} href={makeEnquiry("Business enquiry")}>Open email enquiry <span aria-hidden="true">↗</span></a><p className={styles.email}>Email: <a href={`mailto:${email}`}>{email}</a></p><a className={styles.fallback} href="/contact">Other ways to contact RBA</a><p className={styles.source}>No automatic checkout. A written scope and individual payment instructions follow only after agreement.</p></div></section>
      <aside className={styles.notice} lang="ja"><strong>日本語でのご相談</strong><p>海外スポーツ関連企業の日本市場進出に向けた調査・事業開発のご相談を受け付けます。お見積もり・契約主体・料金・適用税・提供範囲は個別に書面で確認します。子どもの個人情報・映像や健康に関する情報は送らないでください。</p><a href={makeEnquiry("日本語でのご相談")}>日本語で問い合わせる</a> · <a href="/ja/about/governance">運営・団体情報</a> · <a href="/ja/privacy">プライバシーポリシー</a></aside>
    </div>
  </SiteFrame>;
}
