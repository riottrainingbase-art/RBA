import { ArrowRight } from "lucide-react";
import type {Locale} from "./site-frame";
import styles from "./japan-experience.module.css";

const form = "https://form.jotform.com/263084520901047";
const choices = {
 en:["Choose your enquiry", "Team or school", "Individual or family", "Host an RBA clinic overseas", "Business or travel partner", "Explore sports services"],
 ja:["目的別のご相談", "チーム・学校の日本遠征", "個人・家族での参加", "海外クリニックの主催", "企業・旅行事業者の連携", "スポーツサービスを見る"],
 "zh-tw":["選擇洽詢方式", "球隊或學校赴日交流", "個人或家庭參加", "海外主辦RBA訓練營", "企業或旅行業者合作", "查看籃球服務"],"zh-cn":["选择咨询方式", "球队或学校赴日交流", "个人或家庭参加", "海外主办RBA训练营", "企业或旅行业者合作", "查看篮球服务"],
 ko:["문의 유형 선택", "팀·학교 일본 방문", "개인·가족 참가", "해외 RBA 클리닉 개최", "기업·여행사 협력", "농구 서비스 보기"],
} as const;
const extraRegions={
 en:["Additional candidate regions", "Hokkaido", "Chubu", "Kyushu", "Historical activity does not guarantee current host availability."],
 ja:["その他の受入候補", "北海道", "中部", "九州", "過去の開催実績は現在の受入確約ではありません。"],
 "zh-tw":["其他候選地區", "北海道", "中部", "九州", "過往活動不代表已確認接待能力。"],"zh-cn":["其他候选地区", "北海道", "中部", "九州", "过往活动不代表已确认接待能力。"],
 ko:["추가 후보 지역", "홋카이도", "주부", "규슈", "과거 활동이 현재 방문 가능 여부를 보장하지 않습니다."],
} as const;
export function JapanExperienceAdditionalRegions({locale}:{locale:Locale}){
 const c=extraRegions[locale];return <div className={styles.budgetNote}><h3>{c[0]}</h3><p>{c.slice(1,4).join(" / ")}</p><p>{c[4]}</p></div>;
}
export function JapanExperienceEntry({locale}:{locale:Locale}) {
 const prefix=locale==="en"?"":`/${locale}`;
 const c=choices[locale];
 const paths=[form,`${prefix}/opportunities`,`${prefix}/clinic-request`,`${locale==="ko"?"":prefix}/international/partner-with-us`,`${prefix}/international/japan-court-exchange`];
 return <section className={styles.section} aria-labelledby="experience-entry"><div className={styles.sectionHead}><h2 id="experience-entry">{c[0]}</h2></div><div className={styles.cardsFour}>{paths.map((href,i)=><article className={styles.card} key={href}><h3>{c[i+1]}</h3><a className={styles.teamButton} href={href} data-growth-id={`japan-experience-entry-${i}`}>{c[i+1]} <ArrowRight size={16}/></a></article>)}</div></section>;
}
