import Link from "next/link";
import styles from "./saga-winter-report.module.css";

const slug = "saga-winter-clinic-2026-report";
const photos = ["IMG_7008","IMG_7009","IMG_7010","IMG_7013"] as const;
const photo = (name: string) => "/images/journal/saga-winter-2026/" + name + ".webp";
const note = "https://note.com/rba_official/n/n8d731b776bf3";

export function SagaWinterReport({locale="ja"}:{locale?:"ja"|"en"}) {
  const ja=locale==="ja";
  return <section className={styles.report} aria-label={ja?"佐賀クリニック開催報告":"Saga clinic report"}>
    <img className={styles.cover} src={photo(photos[0])} width={900} height={1200} alt={ja?"佐賀WINTER CLINIC 2026の集合写真・361°優秀賞ボード":"Saga Winter Clinic 2026 group photo with the 361° award sign"} loading="lazy"/>
    <div className={styles.copy}>
      <p className={styles.date}><time dateTime="2026-12-28">2026.12.28</time> – <time dateTime="2026-12-29">29</time> / SAGA</p>
      <h2>{ja?"佐賀WINTER CLINIC 2026":"Saga Winter Clinic 2026"}</h2>
      <p>{ja?"ご参加いただいた選手・保護者・関係者の皆さま、ありがとうございました。そして361°様、ご協賛ありがとうございました！":"Thank you to all the players, families and organisers — and to 361° for sponsoring this clinic."}</p>
      <div className={styles.links}><Link href={(ja?"/ja":"")+"/journal/"+slug}>{ja?"開催報告・写真を見る":"Read the report & view photos"} →</Link><Link href={(ja?"/ja":"")+"/journal/"+slug+"#saga-next"}>{ja?"次の開催・地域連携":"Next clinics & regional opportunities"} →</Link>{ja&&<Link href="/ja/national-clinic-tour#why-clinic">なぜRBAは全国でクリニックをするのか →</Link>}<a href={note} target="_blank" rel="noreferrer">note ↗</a></div>
    </div>
  </section>;
}

export function SagaWinterGallery({locale}:{locale:string}) {
  const ja=locale==="ja";
  return <><section className={"section-pad "+styles.gallery} aria-label={ja?"開催写真":"Event photos"}>
    <h2>{ja?"佐賀クリニックの開催写真":"Scenes from the Saga clinic"}</h2>
    <div className={styles.photos}>{photos.map((name,i)=><figure key={name}><img src={photo(name)} width={900} height={1200} alt={ja?`佐賀WINTER CLINIC 2026 開催写真 ${i+1}`:`Saga Winter Clinic 2026 photo ${i+1}`} loading="lazy"/></figure>)}</div>
    <p><a href={note} target="_blank" rel="noreferrer">{ja?"noteでも開催報告を読む":"Read the Japanese report on note"} ↗</a></p>
  </section><SagaNextSteps locale={locale}/></>;
}

export function SagaNextSteps({locale="ja"}:{locale?:string}) {
  const ja=locale==="ja";
  const paths=ja?[
    {href:"/ja/clinic-interest",title:"次回の開催を希望する",body:"佐賀・福岡をはじめ、希望する地域・年代・時期を無料で登録できます。所属チームのまま参加を検討できます。",action:"開催希望を無料登録"},
    {href:"/ja/clinic-request",title:"地域・チームにRBAを呼ぶ",body:"チーム、学校、地域の主催者の方へ。会場・人数・予算が未定でも、単発や継続開催についてご相談いただけます。",action:"開催相談・初回見積無料"},
    {href:"/ja/events/fukuoka-global-youth-cup-2027",title:"福岡で、世界とつながる",body:"2027年4月24日・25日を予定するU13国際交流大会（仮称）。会場・参加条件は調整中です。",action:"大会概要・無料意向登録"},
    {href:"/ja/partners",title:"企業・地域から育成を支える",body:"商品・用品の協力、地域開催の支援、広告・協賛のご相談を受け付けています。",action:"協賛・協力の相談"}
  ]:[
    {href:"/ja/clinic-interest",title:"Request the next clinic",body:"Register your preferred region, age group and dates for free. The form is in Japanese.",action:"Register interest (Japanese)"},
    {href:"/clinic-request",title:"Host a clinic with RBA",body:"Teams, schools and local organisers can discuss one-off or recurring clinics. An initial quote is free.",action:"Discuss hosting"},
    {href:"/ja/events/fukuoka-global-youth-cup-2027",title:"Connect through basketball in Fukuoka",body:"A U13 international exchange tournament is planned for 24–25 April 2027; venue and participation terms are still being arranged.",action:"Event details (Japanese)"},
    {href:"/partners",title:"Support youth development",body:"Businesses and local partners can enquire about product support, local events or sponsorship.",action:"Explore partnership"}
  ];
  return <section id="saga-next" className={styles.next} aria-labelledby="saga-next-title">
    <header><p className={styles.nextLabel}>RBA / NEXT COURT</p><h2 id="saga-next-title">{ja?"佐賀から、次のコートへ。":"From Saga to the next court."}</h2>
    <p>{ja?"今回の学びを、一度きりで終わらせない。佐賀・福岡をはじめ、各地域の選手、指導者、主催者の皆さまと一緒に、継続して成長できる機会をつくります。":"We want the learning in Saga to continue. Together with players, coaches and local organisers, we aim to create more opportunities to grow."}</p></header>
    {ja&&<p className={styles.continue}>私たちは、住んでいる地域や所属チームだけで、子どもたちの学ぶ機会が決まってほしくないと考えています。<Link href="/ja/national-clinic-tour#why-clinic">クリニックの目的と保護者の皆さまへ →</Link></p>}
    <div className={styles.nextGrid}>{paths.map(p=><article key={p.href} className={styles.nextCard}><h3>{p.title}</h3><p>{p.body}</p><Link href={p.href}>{p.action} →</Link></article>)}</div>
    {ja&&<p className={styles.continue}>中国・四国地方での開催も検討しています。<Link href="/ja/national-clinic-tour#chugoku-shikoku">広島・愛媛をはじめ、地域の開催希望・協力について →</Link></p>}
    <p className={styles.nextFine}>{ja?"希望登録・開催相談は無料です。送信だけで参加確定・契約・決済は発生しません。開催日・会場・参加費は決まり次第、正式にご案内します。":"Interest and hosting enquiries are free; submitting an enquiry does not create a booking, contract or payment. Dates, venues and fees are announced when confirmed."}</p>
    {ja&&<p className={styles.continue}>参加した選手・保護者の方は <Link href="/ja/my-homecourt">MY HOME COURT（無料）</Link> で日々の学びを続けられます。</p>}
  </section>;
}
