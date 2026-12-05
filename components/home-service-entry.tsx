import type {Locale} from "./site-frame";
import styles from "./home-service-entry.module.css";
const copy={
 ja:["目的から探す","選手・保護者の方","指導者の方","チーム・主催者の方","企業・団体の方","開催予定・参加申込","サービス内容・料金を見る","クリニック・キャンプ・スクール","D-HUB・指導者講習・教材","訪問指導・地域開催・国際交流","広告・協賛・共同企画"],
 en:["Choose your next step","Players & families","Coach education","Teams & organisers","Businesses & partners","Upcoming programmes & registration","Compare services & fees","Clinics, camps and schools","D-HUB, seminars and resources","Team visits, hosting and international exchange","Advertising, sponsorship and collaboration"],
 "zh-tw":["依目的選擇","選手與家長","教練教育","球隊與主辦者","企業與夥伴","活動日程及報名","比較服務與費用","籃球訓練、培育營、學校","D-HUB、講座、教材","球隊指導、主辦及國際交流","廣告、贊助、共同企劃"],
 ko:["목적에 맞게 선택","선수·보호자","지도자 교육","팀·주최자","기업·파트너","개최 일정·참가 신청","서비스·요금 비교","클리닉·캠프·스쿨","D-HUB·강의·교재","팀 방문·지역 개최·국제 교류","광고·협찬·공동 기획"]
} as const;
export function HomeServiceEntry({locale}:{locale:Locale}){
 const c=copy[locale],prefix=locale==="en"?"":"/"+locale,ids=["families","coaches","teams","corporate"];
 return <section className={styles.section} data-home-service-entry aria-label={c[0]}><div className={styles.head}><p>RBA / FIND YOUR NEXT COURT</p><h2>{c[0]}</h2></div><div className={styles.grid}>{ids.map((id,i)=><a key={id} className={styles.card} href={prefix+"/services#"+id} data-growth-id={"home-services-"+locale+"-"+id}><span>0{i+1}</span><strong>{c[i+1]}</strong><small>{c[i+7]}</small><b aria-hidden="true">→</b></a>)}</div><div className={styles.actions}><a href={prefix+"/opportunities"} className={styles.primary}>{c[5]} →</a><a href={prefix+"/services"} className={styles.secondary}>{c[6]} →</a></div></section>
}
