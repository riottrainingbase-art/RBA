import type {Locale} from "./site-frame";
import styles from "./rba-access-introduction.module.css";

const copy={
 ja:{tag:"構想・受付準備中",title:"コートをひらく。未来を広げる。",lead:"経済的・地理的な理由で、子どもたちがバスケットボールの学びを諦めなくてよい環境を目指す育成支援構想です。",items:[["PLAY","参加機会","練習や育成活動への参加障壁を減らす。"],["GIRLS","女子育成","女子選手の学びと競技経験を広げる。"],["LOCAL","地域","地方・離島の学びの機会を増やす。"],["GLOBAL","国際交流","適切な条件で国際育成交流の機会を検討する。"],["EDUCATION","学びと安全","指導者教育・安全な育成環境を支える。"]],notice:"寄付・支援金の受付は開始していません。受領主体、使途、規約、会計・決済条件の確認後にご案内します。既存の企業広告・会員契約・参加費とは別の構想です。税控除、支援対象への選定、競技上の成果は保証しません。",transparency:"使途別の会計、対象者の公平な選考、個人情報保護、活動報告を制度の基本とする予定です。"},
 en:{tag:"IN DEVELOPMENT · NOT ACCEPTING FUNDS",title:"Open the court. Expand the future.",lead:"A proposed youth development initiative to reduce financial and geographical barriers to learning through basketball.",items:[["PLAY","Access to play","Reduce barriers to participation in development activities."],["GIRLS","Girls’ opportunities","Expand learning and playing experiences for girls."],["LOCAL","Local access","Explore more opportunities in underserved regions."],["GLOBAL","Global learning","Consider appropriate international learning opportunities."],["EDUCATION","Learning and safety","Support coach learning and safer development environments."]],notice:"Donations and financial contributions are not being accepted. The receiving entity, permitted uses, terms, accounting and payment eligibility must be confirmed first. This initiative is separate from existing advertising, membership and programme fees. Tax benefits, selection and sporting outcomes are not guaranteed.",transparency:"Restricted-use accounting, fair selection, privacy and activity reporting are proposed safeguards."},
 "zh-tw":{tag:"規劃中 · 尚未接受捐款",title:"打開球場，拓展未來。",lead:"這是一項規劃中的青少年培育計畫，希望減少經濟及地理因素造成的籃球學習障礙。",items:[["PLAY","參與機會","減少參與培育活動的障礙。"],["GIRLS","女子培育","拓展女球員的學習與比賽經驗。"],["LOCAL","地方機會","探索地方及離島的學習機會。"],["GLOBAL","國際交流","在適當條件下評估國際交流機會。"],["EDUCATION","學習與安全","支持教練教育及安全培育環境。"]],notice:"目前尚未接受捐款或資金支持。須先確認收款主體、用途、條款、會計及支付資格。本計畫與既有企業廣告、會員及活動費用分開，不保證稅務優惠、入選或競技成果。",transparency:"計畫以用途會計、公平選擇、個人資料保護及活動報告為基本原則。"},
 ko:{tag:"기획 중 · 기부금 접수 전",title:"코트를 열고, 미래를 넓히다.",lead:"경제적·지역적 이유로 농구를 배울 기회를 놓치지 않도록 돕는 청소년 육성 지원 구상입니다.",items:[["PLAY","참여 기회","육성 활동 참여의 장벽을 줄입니다."],["GIRLS","여자 선수 육성","여자 선수의 학습과 경기 경험을 넓힙니다."],["LOCAL","지역 기회","지역과 섬의 학습 기회를 모색합니다."],["GLOBAL","국제 교류","적절한 조건에서 국제 학습 기회를 검토합니다."],["EDUCATION","학습과 안전","코치 교육과 안전한 육성 환경을 지원합니다."]],notice:"현재 기부금과 지원금을 받지 않습니다. 수령 주체, 사용 목적, 약관, 회계 및 결제 자격을 먼저 확인합니다. 기존 광고·회원·참가비와 별개의 구상이며 세제 혜택, 선정 또는 경기 성과를 보장하지 않습니다.",transparency:"목적별 회계, 공정한 선정, 개인정보 보호, 활동 보고를 기본 원칙으로 계획합니다."}
} as const;

export function RbaAccessIntroduction({locale}:{locale:Locale}){
  const x=locale==="ja"?copy.ja:locale==="zh-tw"?copy["zh-tw"]:locale==="ko"?copy.ko:copy.en;
  return <section className={styles.section} id="rba-access" aria-labelledby="rba-access-title">
    <div className={styles.inner}>
      <p className={styles.kicker}>RIOT BASKETBALL ACADEMY / ACCESS</p>
      <p className={styles.status}>{x.tag}</p>
      <h2 id="rba-access-title">{x.title}</h2>
      <p className={styles.lead}>{x.lead}</p>
      <div className={styles.grid}>{x.items.map(([id,title,desc])=><article key={id} className={styles.item}><span>{id}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      <p className={styles.transparency}>{x.transparency}</p>
      <p className={styles.notice}>{x.notice}</p>
    </div>
  </section>;
}
