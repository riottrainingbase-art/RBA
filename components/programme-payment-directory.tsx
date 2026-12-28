import type { Locale } from "./site-frame";
import { publicProgrammeCatalogue } from "./public-programme-catalogue";
import { QuickActions } from "./quick-actions";
import styles from "./clinic-entry-list.module.css";
const text={
 ja:["企画別の公式受付","開催日・会場・対象・料金・受付方法を確認してください。","詳細・申込状況へ","日本語の詳細へ","英語の詳細へ","開催情報のみ","既に決済済みの方は再決済せずお問い合わせください。"],
 en:["Official programme registration","Compare dates, venues, eligibility, fees and registration methods.","Details & registration status","Details in Japanese","Details in English","Information only","If already paid, do not pay again. Contact RBA for support."],
 "zh-tw":["各活動官方報名","確認日期、場地、對象、費用及報名方式。","詳情及報名狀態","日文詳情","英文詳情","僅活動資訊","已付款請勿重複付款，如需協助請聯絡RBA。"],
 "zh-cn":["各活动官方报名","确认日期、场地、对象、费用及报名方式。","详情及报名状态","日文详情","英文详情","仅活动信息","已付款请勿重复付款，如需协助请联系RBA。"],
 ko:["프로그램별 공식 신청","일정·장소·대상·요금·신청 방법을 확인하세요.","상세 및 신청 상태","일본어 상세","영어 상세","행사 정보만 제공","이미 결제하셨다면 재결제하지 말고 RBA에 문의하세요."]
} as const;
export function ProgrammePaymentDirectory({locale}:{locale:Locale}){
 const c=text[locale],i=({en:0,ja:1,"zh-tw":2,ko:3,"zh-cn":4} as const)[locale];
 const items=publicProgrammeCatalogue(locale);
 return <section id="official-programmes" className={styles.section} aria-label={c[0]}><header><p className={styles.kicker}>RBA / OFFICIAL ENTRY</p><h2>{c[0]}</h2><p>{c[1]}</p></header><div className={styles.cards}>{items.map(p=>{
 const candidate=p.id==="okinawa-december-camp"?(locale==="ko"?"/ko/events/okinawa-international-camp-2026":locale==="ja"?"/ja/events/okinawa-international-camp-2026":locale==="zh-tw"?"https://okinawa.camp/?lang=zh-TW":locale==="zh-cn"?"https://okinawa.camp/?lang=zh-CN":"https://okinawa.camp/"):locale==="ja"?p.japaneseInfoPath||p.applicationUrl:p.applicationUrl;
 const prefix=locale==="en"?"":"/"+locale;
 const fallback=prefix+"/opportunities";
 // Never expose a raw checkout or arbitrary external link from the directory.
 const partnerCamp=candidate==="https://okinawa.camp/"||candidate==="https://okinawa.camp/?lang=zh-TW"||candidate==="https://okinawa.camp/?lang=zh-CN";
 const href=partnerCamp||candidate.startsWith("/")&&!candidate.startsWith("//")&&!candidate.startsWith("/api/")?candidate:fallback;
 const language=partnerCamp?locale:href.startsWith("/ja/")?"ja":href.startsWith("/zh-tw/")?"zh-tw":href.startsWith("/zh-cn/")?"zh-cn":href.startsWith("/ko/")?"ko":"en";
 const label=p.infoOnly?c[5]:language==="ja"&&locale!=="ja"?c[3]:language==="en"&&locale!=="en"?c[4]:c[2];
 return <article className={styles.card} key={p.id}><p className={styles.date}>{p.date[i]}</p><h3>{p.title[i]}</h3><p className={styles.meta}>{p.place[i]}<br/>{p.audience[i]}</p><p className={styles.fee}>{p.price[i]}</p><p className={styles.method}>{p.payment[i]}</p><a className={styles.primary} href={href} data-growth-id={"payment-directory-"+p.id}>{label}<span aria-hidden="true">→</span></a></article>})}</div><p className={styles.note}>{c[6]}</p><QuickActions locale={locale}/></section>
}
