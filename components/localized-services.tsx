import type {Metadata} from "next";
import Image from "next/image";
import {SiteFrame} from "./site-frame";
import {GrowthClickTracking} from "./growth-click-tracking";
import styles from "../app/ja/services/services.module.css";
type Lang="en"|"zh-tw"|"zh-cn"|"ko";
const copy={
 en:{
 title:"RBA official services & fees",headline:"Learn, develop and work together.",sub:"Choose the support that fits your purpose.",intro:"Compare the purpose, fees, eligibility and official entry points for players, families, coaches, teams and businesses. Each service has its own contract.",
 roles:[
 ["Players & families","Development beyond one session","JPY 3,300/month","Use the HOMECOURT monthly plan for goals, reflection and development resources; free resources are also available. School, club and trip participation fees are separate.","The registered monthly fee is JPY 3,300; confirm tax, billing and current terms before joining.","Explore HOMECOURT","Find activities and clinics"],
 ["Coaches","Learn, practise, review","JPY 3,300/month","D-HUB COACH LAB connects practice design, decisions in games and long-term development. It is more than a video library.","Registered COACH LAB fee; guest instructors and special online seminars are separate. Weekly Tuesday 20:00–21:30 JST programme; confirm the member schedule.","Explore D-HUB","Coach education"],
 ["Teams & organisers","Build training around your needs","From JPY 33,000 / 3 hours","We discuss the age group, numbers, court, staffing and development needs to design training that connects skills, decision-making and game understanding.","Reference: half day JPY 55,000; full day JPY 88,000. Facility, travel, tax treatment and final scope are confirmed in writing. No advance payment before a quote.","Request a free hosting consultation","Team training details (Japanese)"],
 ["Businesses & partners","Support children's development","JPY 11,000/month","Monthly advertising covers agreed official-page and activity-report placements. Event sponsorship and regional collaboration are agreed separately.","One monthly advertising unit, tax included. Sponsorship, one-off support and annual naming arrangements are separate contracts. Existing partners do not pay again.","Advertising details (Japanese)","Discuss partnership"]
 ],
 extra:"International team visits & exchange",advanced:"Individual mentoring, continuing support and corporate training: consultation and quotation only where not yet formally launched.",advanceLink:"Advanced services (Japanese)",process:"A transparent process",steps:[["Choose your purpose","Consider age, current team, coaching needs or corporate objectives."],["Check conditions","Confirm dates, venue, eligibility, costs, rights and cancellation."],["Use the official entry","Use the correct form and payment route; interest registration is not a paid application."],["Continue learning","Review your participation. Recurring billing follows the agreed plan."]],note:"This overview does not guarantee availability, payment acceptance or eligibility. International travel, accommodation and programmes involving minors require separate checks. Current official application or written quotation governs the final terms.",ask:"Contact RBA for a free enquiry"
 },
 "zh-tw":{
 title:"RBA 官方服務與費用",headline:"學習、成長、共同合作。",sub:"依照目的選擇適合的支持。",intro:"選手、家長、教練、球隊與企業可比較服務內容、費用、資格及官方入口；各服務適用不同合約。",
 roles:[
 ["選手與家長","不止一次訓練的培育","每月3,300日圓","HOMECOURT月費方案提供目標、回顧與培育資源，也有免費內容。學校、俱樂部及遠征參加費另計。","登錄月費3,300日圓；加入前確認稅費、扣款及最新條款。","查看HOMECOURT","尋找活動與訓練"],
 ["教練","學習、實踐、回顧","每月3,300日圓","D-HUB COACH LAB結合訓練設計、比賽判斷與長期培育，不只是影片資料庫。","COACH LAB登錄月費；客座講師及特別線上講座另計。每週二20:00–21:30日本時間的學習方案，請確認會員日程。","查看D-HUB","教練教育"],
 ["球隊與主辦者","依需求設計訓練","3小時33,000日圓起","了解年齡、人數、場地、人員及培育課題後，設計連結技術、判斷與比賽理解的訓練。","參考：半日55,000日圓／全日88,000日圓。場地、交通、稅費及最終內容以書面確認，報價前無需付款。","免費洽詢主辦","球隊訓練詳情（日文）"],
 ["企業與地方夥伴","支持孩子的成長","每月11,000日圓","月費廣告包含約定的官方頁面及活動報告曝光。活動贊助及地方合作另行協議。","每月廣告一單位（含稅）。贊助、單次支持、年度冠名為不同合約；現有夥伴無需重複付款。","廣告詳情（日文）","洽談合作"]
 ],
 extra:"海外球隊訪日及交流",advanced:"尚未正式推出的個別指導、持續支持及企業培訓，僅接受諮詢與報價。",advanceLink:"進階服務（日文）",process:"透明的申請流程",steps:[["選擇目的","確認年齡、所屬球隊、指導課題或企業目標。"],["確認條件","確認日期、場地、資格、額外費用、權利及取消規定。"],["使用官方入口","使用正確表單及付款方式；意向登記不是付費申請。"],["持續學習","回顧參加經驗，定期扣款依約定方案。"]],note:"本頁不保證名額、付款受理或資格。國際旅行、住宿及未成年人活動須另行確認；最終條件以官方申請或書面報價為準。",ask:"免費聯絡RBA"
 },
 "zh-cn":{
 title:"RBA 官方服务与费用",headline:"学习、成长、共同合作。",sub:"依照目的选择适合的支持。",intro:"球员、家长、教练、球队与企业可比较服务内容、费用、资格及官方入口；各服务适用不同合约。",
 roles:[
 ["球员与家长","不止一次训练的培育","每月3,300日圆","HOMECOURT月费方案提供目标、回顾与培育资源，也有免费内容。学校、俱乐部及远征参加费另计。","登记月费3,300日圆；加入前确认税费、扣款及最新条款。","查看HOMECOURT","寻找活动与训练"],
 ["教练","学习、实践、回顾","每月3,300日圆","D-HUB COACH LAB结合训练设计、比赛判断与长期培育，不只是视频数据库。","COACH LAB登记月费；客座讲师及特别线上讲座另计。每周二20:00–21:30日本时间的学习方案，请确认会员日程。","查看D-HUB","教练教育"],
 ["球队与主办者","依需求设计训练","3小时33,000日圆起","了解年龄、人数、场地、人员及培育课题后，设计将技术、判断与比赛理解相连接的训练。","参考：半日55,000日圆／全日88,000日圆。场地、交通、税费及最终内容以书面确认，报价前无需付款。","免费咨询主办","球队训练详情（日文）"],
 ["企业与地方伙伴","支持孩子的成长","每月11,000日圆","月费广告包含约定的官方页面及活动报告曝光。活动赞助及地方合作另行协议。","每月一个广告单位（含税）。赞助、单次支持、年度冠名为不同合约；现有伙伴无需重复付款。","广告详情（日文）","洽谈合作"]
 ],
 extra:"海外球队访日及交流",advanced:"尚未正式推出的个别指导、持续支持及企业培训，仅接受咨询与报价。",advanceLink:"高级服务（日文）",process:"透明的申请流程",steps:[["选择目的","确认年龄、所属球队、指导课题或企业目标。"],["确认条件","确认日期、场地、资格、额外费用、权利及取消规定。"],["使用官方入口","使用正确表单及付款方式；意向登记不是付费申请。"],["持续学习","回顾参加经验，定期扣款依约定方案。"]],note:"本页不保证名额、付款受理或资格。国际旅行、住宿及未成年人活动须另行确认；最终条件以官方申请或书面报价为准。",ask:"免费联系RBA"
 },
 ko:{
 title:"RBA 공식 서비스·요금",headline:"배우고 성장하고 함께합니다.",sub:"목적에 맞는 지원을 선택하세요.",intro:"선수·보호자·지도자·팀·기업별 서비스, 요금, 대상 및 공식 신청 창구를 비교할 수 있습니다. 서비스별 계약은 서로 다릅니다.",
 roles:[
 ["선수·보호자","한 번의 훈련을 넘어 지속 성장","월 3,300엔","HOMECOURT 월간 플랜에서 목표, 회고, 육성 자료를 활용할 수 있으며 무료 자료도 있습니다. 스쿨·클럽·원정 참가비는 별도입니다.","등록된 월 요금은 3,300엔입니다. 가입 전에 세금, 청구 및 최신 조건을 확인하세요.","HOMECOURT 보기","활동·클리닉 찾기"],
 ["지도자","배우고 실천하고 돌아보기","월 3,300엔","D-HUB COACH LAB은 훈련 설계, 경기 판단 및 장기 육성을 연결하며 단순 영상 판매가 아닙니다.","COACH LAB 등록 요금입니다. 초청 강사·특별 온라인 강의는 별도입니다. 매주 화요일 20:00–21:30 일본 시간 학습 프로그램이며 회원 일정을 확인하세요.","D-HUB 보기","지도자 교육"],
 ["팀·지역 주최자","필요에 맞춰 훈련 설계","3시간 33,000엔부터","대상 연령, 인원, 체육관, 인력 및 육성 과제를 확인해 기술·판단·경기 이해를 연결하는 훈련을 제안합니다.","참고: 반일 55,000엔 / 종일 88,000엔. 시설·이동·세금 및 최종 범위는 서면 확인하며 견적 전 결제는 필요 없습니다.","무료 개최 상담","팀 지도 상세(일본어)"],
 ["기업·지역 파트너","아이들의 성장을 지원","월 11,000엔","월간 광고는 합의된 공식 페이지 및 활동 보고서에 게재합니다. 행사 협찬 및 지역 협력은 별도 협의합니다.","월 광고 1구좌(세금 포함). 협찬, 일회성 지원 및 연간 명칭 계약은 별도입니다. 기존 계약은 재결제하지 마세요.","광고 상세(일본어)","파트너십 상담"]
 ],
 extra:"해외팀 일본 방문·교류",advanced:"아직 정식 출시하지 않은 개별 멘토링, 지속 지원 및 기업 교육은 상담·견적만 가능합니다.",advanceLink:"심화 서비스(일본어)",process:"투명한 신청 절차",steps:[["목적 선택","연령, 소속팀, 지도 과제 또는 기업 목적을 고려합니다."],["조건 확인","일정, 장소, 대상, 추가 비용, 권리 및 취소 규정을 확인합니다."],["공식 창구 이용","해당 양식과 결제 경로를 이용합니다. 의향 등록은 유료 신청이 아닙니다."],["학습 지속","참가를 돌아보고 정기 결제는 계약 조건에 따릅니다."]],note:"이 안내는 정원, 결제 승인 또는 참가 자격을 보장하지 않습니다. 해외여행, 숙박 및 미성년자 활동은 별도 확인이 필요합니다. 최종 조건은 공식 신청 또는 서면 견적을 따릅니다.",ask:"RBA 무료 문의"
 }
} as const;
const langUrls={en:"https://riotbasketballacademy.com/services",ja:"https://riotbasketballacademy.com/ja/services","zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/services","zh-Hant-CN":"https://riotbasketballacademy.com/zh-cn/services",ko:"https://riotbasketballacademy.com/ko/services"};
export function serviceMetadata(locale:Lang):Metadata{const c=copy[locale];return {title:c.title,description:c.intro,alternates:{canonical:locale==="zh-tw"?langUrls["zh-Hant-TW"]:locale==="zh-cn"?langUrls["zh-Hant-CN"]:langUrls[locale],languages:langUrls}}}
export function LocalizedServices({locale}:{locale:Lang}){
 const c=copy[locale],prefix=locale==="en"?"":"/"+locale,ids=["families","coaches","teams","corporate"] as const;
 const hrefs=[[prefix+"/home-court",prefix+"/opportunities"],[prefix+"/d-hub",prefix+"/coaches"],[prefix+"/clinic-request","/ja/team-training"],["/ja/support",prefix+"/partners"]];
 return <SiteFrame locale={locale} languagePage="services"><div className={styles.page}><GrowthClickTracking/><section className={styles.hero}><div className={styles.wrap}><div className={styles.brand}><Image src="/rba-logo-original.jpg" alt="RBA" width={48} height={68}/><span>RIOT BASKETBALL ACADEMY / OFFICIAL SERVICES</span></div><p className={styles.kicker}>CHOOSE THE RIGHT NEXT STEP</p><h1>{c.headline}<br/><span>{c.sub}</span></h1><p className={styles.lead}>{c.intro}</p><nav className={styles.heroActions} aria-label={c.title}>{c.roles.map((r,i)=><a key={ids[i]} href={"#"+ids[i]}>{r[0]}</a>)}</nav></div></section>
 <section className={styles.section}><div className={styles.wrap}><div className={styles.cards}>{c.roles.map((r,i)=><article key={ids[i]} id={ids[i]} className={styles.card}><div className={styles.cardMeta}>0{i+1} / RBA SERVICES</div><div className={styles.cardHeading}><div><h3>{r[0]}</h3><p className={styles.subtitle}>{r[1]}</p></div><span className={styles.fee}>{r[2]}</span></div><p className={styles.body}>{r[3]}</p><p className={styles.feeNote}>{r[4]}</p><div className={styles.cardActions}><a className={styles.primary} href={hrefs[i][0]} data-growth-id={"services-"+locale+"-"+ids[i]+"-primary"}>{r[5]} →</a><a className={styles.secondary} href={hrefs[i][1]} data-growth-id={"services-"+locale+"-"+ids[i]+"-secondary"}>{r[6]} →</a>{i===2&&<a className={styles.secondary} href={prefix+"/international/japan-experience"}>{c.extra} →</a>}</div></article>)}</div><div className={styles.advancedCallout}><div><strong>RBA ADVANCED SERVICES</strong><p>{c.advanced}</p></div><a href="/ja/services/advanced">{c.advanceLink} →</a></div></div></section>
 <section className={styles.flow}><div className={styles.wrap}><h2>{c.process}</h2><div className={styles.steps}>{c.steps.map(([h,b],i)=><div key={h}><b>0{i+1}</b><h3>{h}</h3><p>{b}</p></div>)}</div><p className={styles.footnote}>{c.note}</p></div></section>
 <section className={styles.closer}><div className={styles.wrap}><h2>{c.ask}</h2><a href="https://form.jotform.com/262590542634055">{c.ask} →</a></div></section></div></SiteFrame>
}
