import type { Metadata } from "next";
import { ArrowRight, Globe2, ShieldCheck } from "lucide-react";
import { SiteFrame, localePath, type Locale } from "./site-frame";
import styles from "./japan-experience.module.css";

const route="international/academy-partnership";
const origin="https://riotbasketballacademy.com";
const copy={
 en:{
  title:"Build a better basketball culture, together.",
  description:"Explore long-term youth basketball academy partnerships, coach education and development pathways with RBA in Asia.",
  lead:"A good academy is more than a training session. We work with local clubs, schools and coaches to explore a development environment where every child can learn, play and grow.",
  link:"Build a local academy with RBA",linkBody:"Explore a long-term development partnership, beyond a one-off clinic.",
  ageTitle:"Development at every age",
  ages:[["U10","Discover the game","Enjoyment, fundamental movement, ball skills and small-sided games. Every child gets meaningful opportunities to play."],["U12","Learn to solve problems","Read the court, make decisions, create space, work with teammates and develop adaptable skills."],["U15","Prepare for the next level","Game understanding, individual development, age-appropriate strength and conditioning, recovery and increasing responsibility."]],
  cultureTitle:"Culture is the foundation",
  pillars:[["Mindset & attitude","Curiosity, respect, confidence and learning from mistakes—not fear of failure."],["Speed & decisions","Perceive, decide and act in changing game situations. Connect technical practice to actual play."],["Enjoyment & inclusion","Welcome children of every background, ability and community. Evaluate individual needs rather than stereotypes."],["Coach development","A shared curriculum, observation, feedback and ongoing learning for local coaches."]],
  partnerTitle:"How a partnership could work",
  roles:[["RBA","Coaching philosophy, curriculum design, coach education, development evaluation and potential international exchange."],["Local partner","Local coaches, appropriate courts, family communication, administration, and compliance with local requirements."],["Shared responsibilities","Safeguarding, staff standards, age-group design, programme quality, transparent budgets and agreed evaluation."]],
  phaseTitle:"Start small. Build for the long term.",
  phases:["Understand local needs, community access, facilities and coach availability.","Agree a pilot programme and its budget, responsibilities, permissions and safeguarding arrangements in writing.","Review participation, enjoyment, skill transfer, coaching quality and financial sustainability before expanding."],
  proofTitle:"Get to know RBA",proofBody:"Explore our existing development philosophy, published activity information and coach-learning resources. International exchanges and future local partnerships are assessed separately.",
  proofLinks:["Our approach","Published activities","Coach education","Organisation & governance"],
  contact:"Discuss a local partnership",contactBody:"Tell us your country and city, organisation, age groups, coaching team, available facilities, objectives and preferred timing. Please use an adult representative and do not send children's personal data.",
  mailSubject:"RBA | Local academy partnership enquiry",
  mailBody:"Organisation:\nCountry / city:\nAdult representative:\nAge groups:\nCoaches and facilities:\nGoals and timing:\n",
  whatsapp:"Discuss via WhatsApp",email:"Email a partnership enquiry",
  notice:"This is an invitation to discuss a possible collaboration, not an announcement of an established academy or signed joint venture. No registration, investment, payment or booking is requested. Any local operation requires written agreements, relevant permissions, financial and legal review, and safeguarding arrangements. RBA’s existing Japanese bylaws and contracting arrangements remain unchanged."
 },
 ja:{
  title:"地域とともに、新しいバスケットボール文化を。",
  description:"アジアのクラブ・学校・指導者との長期的なアカデミー育成連携、指導者教育、年代別育成のご相談。",
  lead:"アカデミーは、単に練習を提供する場所ではありません。地域のクラブ・学校・指導者と、すべての子どもが学び、プレーし、成長できる育成環境づくりを検討します。",
  link:"地域のアカデミーをともにつくる",linkBody:"単発のクリニックにとどまらない、長期的な育成連携のご相談。",
  ageTitle:"年代に応じた育成",
  ages:[["U10","バスケットボールと出会う","楽しさ、基本動作、ボール操作、少人数ゲーム。すべての子どもに意味のあるプレー機会を。"],["U12","状況を見て解決する","コートを読み、判断し、スペースをつくり、仲間と連携する。変化に対応できる技術を育てます。"],["U15","次のステージに備える","ゲーム理解、個別育成、発達段階に合ったS&C、休養の大切さと、自分で考える力を段階的に育てます。"]],
  cultureTitle:"育成文化こそが土台",
  pillars:[["マインドセット・姿勢","失敗を恐れるのではなく、好奇心、尊重、自信、失敗から学ぶ姿勢を大切に。"],["スピード・判断","変化するゲーム状況で、認知・判断・実行をつなげる。技術を実際のプレーへ。"],["楽しさ・多様性","背景や競技力、地域を問わず子どもを迎え、一人ひとりの特性と成長を尊重。"],["指導者教育","共通の育成方針、練習観察、フィードバック、継続的な学びを地域の指導者と構築。"]],
  partnerTitle:"連携の役割分担案",
  roles:[["RBA","育成理念、カリキュラム設計、指導者教育、育成評価、国際交流の可能性。"],["現地パートナー","地域の指導者、適切な会場、保護者との連絡、運営事務、現地の規則・要件の確認。"],["共同で担うこと","子どもの安全、指導基準、年代別設計、品質管理、透明な予算と評価方法。"]],
  phaseTitle:"小さく始め、長期的に育てる。",
  phases:["地域のニーズ、参加しやすさ、施設、指導者体制を確認。","試行プログラムの予算、責任分担、許認可、安全対策を文書で合意。","参加機会、楽しさ、試合への技術転移、指導の質、財務面の持続性を評価してから拡大。"],
  proofTitle:"RBAを知る",proofBody:"既存の育成方針、公開している活動情報、指導者向け学習資源をご覧ください。国際交流や将来の現地連携は案件ごとに確認します。",
  proofLinks:["育成方針","活動情報","指導者教育","団体概要・会則"],
  contact:"地域連携について相談する",contactBody:"国・都市、団体名、対象年代、指導者体制、利用可能な会場、目的、希望時期を成人の代表者からお知らせください。子どもの個人情報は送らないでください。",
  mailSubject:"RBA｜地域アカデミー連携のご相談",
  mailBody:"団体名：\n国・都市：\n成人代表者：\n対象年代：\n指導者・会場：\n目的・希望時期：\n",
  whatsapp:"WhatsAppで相談",email:"メールで連携相談",
  notice:"本ページは連携の相談窓口であり、アカデミーの設立や共同事業契約が確定したことを示すものではありません。申込・出資・決済・予約は受け付けていません。現地運営は書面合意、必要な許認可、法務・財務確認、安全体制の確立が前提です。RBAの現行の日本の会則・契約関係は変更しません。"
 },
 "zh-tw":{
  title:"與在地夥伴一起，建立更好的籃球文化。",
  description:"探索RBA在亞洲的長期青少年籃球學院合作、教練教育與分齡培育。",
  lead:"好的籃球學院不只是提供訓練課程。我們希望與在地球隊、學校和教練共同探索讓每位孩子學習、上場及成長的環境。",
  link:"與RBA共同培育在地學院",linkBody:"不只是一場訓練營，探索長期的青少年培育合作。",
  ageTitle:"依年齡設計培育",
  ages:[["U10","認識籃球","享受運動、基本動作、控球與小組比賽，讓每位孩子都有實際上場的機會。"],["U12","學會解決問題","閱讀球場、判斷、創造空間、與隊友合作，培養能因應變化的技術。"],["U15","準備下一階段","比賽理解、個別培育、符合發展階段的肌力與體能訓練、休息及自主責任。"]],
  cultureTitle:"文化是培育的基礎",
  pillars:[["心態與態度","鼓勵好奇心、尊重、自信與從錯誤中學習，而非害怕失敗。"],["速度與判斷","在變化的比賽情境中連結感知、判斷與行動，讓技術真正應用於比賽。"],["樂趣與共融","歡迎不同背景、能力與社群的孩子，尊重個人的需求與發展。"],["教練教育","共同課程、觀摩、回饋，以及在地教練持續學習。"]],
  partnerTitle:"合作分工構想",
  roles:[["RBA","培育理念、課程設計、教練教育、成長評估及國際交流的可能性。"],["在地夥伴","在地教練、合適場地、家庭聯絡、行政及當地規範確認。"],["共同責任","兒少安全、教練標準、分齡設計、品質、透明預算及共同評估。"]],
  phaseTitle:"從小規模開始，長期發展。",
  phases:["了解社區需求、參與機會、場地及教練資源。","以書面確認試行方案、預算、分工、許可及兒少安全措施。","評估參與、樂趣、技術應用、教練品質及財務永續性，再考慮擴大。"],
  proofTitle:"認識RBA",proofBody:"了解現有培育理念、公開活動及教練學習資源。國際交流與未來合作需逐案確認。",
  proofLinks:["培育理念","活動資訊","教練教育","團體概要與規章"],
  contact:"洽詢在地合作",contactBody:"請成年代表提供國家、城市、單位、年齡組別、教練、場地、目標與希望時間。請勿傳送兒少個人資料。",
  mailSubject:"RBA｜在地籃球學院合作洽詢",
  mailBody:"單位：\n國家／城市：\n成年代表：\n年齡組別：\n教練及場地：\n目標及時間：\n",
  whatsapp:"WhatsApp洽詢",email:"電子郵件洽詢",
  notice:"本頁僅為合作洽詢，不代表學院已成立或合資已簽約，不接受報名、投資、付款或預約。在地運營須完成書面協議、必要許可、法律及財務審查與兒少安全安排。RBA現行日本規章及契約關係維持不變。"
 },"zh-cn":{
  title:"与在地伙伴一起，创建更好的篮球文化。",
  description:"探索RBA在亚洲的长期青少年篮球学院合作、教练教育与分龄培育。",
  lead:"好的篮球学院不只是提供训练课程。我们希望与在地球队、学校和教练共同探索让每位孩子学习、上场及成长的环境。",
  link:"与RBA共同培育在地学院",linkBody:"不只是一场训练营，探索长期的青少年培育合作。",
  ageTitle:"依年龄设计培育",
  ages:[["U10","认识篮球","享受运动、基本动作、控球与小组比赛，让每位孩子都有实际上场的机会。"],["U12","学会解决问题","阅读球场、判断、创造空间、与队友合作，培养能因应变化的技术。"],["U15","准备下一阶段","比赛理解、个别培育、符合发展阶段的肌力与体能训练、休息及自主责任。"]],
  cultureTitle:"文化是培育的基础",
  pillars:[["心态与态度","鼓励好奇心、尊重、自信与从错误中学习，而非害怕失败。"],["速度与判断","在变化的比赛情境中链接感知、判断与行动，让技术真正应用于比赛。"],["乐趣与共融","欢迎不同背景、能力与社区的孩子，尊重个人的需求与发展。"],["教练教育","共同课程、观摩、回馈，以及在地教练持续学习。"]],
  partnerTitle:"合作分工构想",
  roles:[["RBA","培育理念、课程设计、教练教育、成长评估及国际交流的可能性。"],["在地伙伴","在地教练、合适场地、家庭联系、行政及当地规范确认。"],["共同责任","儿少安全、教练标准、分龄设计、品质、透明预算及共同评估。"]],
  phaseTitle:"从小规模开始，长期发展。",
  phases:["了解社区需求、参与机会、场地及教练资源。","以书面确认试行方案、预算、分工、许可及儿少安全措施。","评估参与、乐趣、技术应用、教练品质及财务持久性，再考虑扩大。"],
  proofTitle:"认识RBA",proofBody:"了解现有培育理念、公开活动及教练学习资源。国际交流与未来合作需逐案确认。",
  proofLinks:["培育理念","活动信息","教练教育","团体概要与规章"],
  contact:"咨询在地合作",contactBody:"请成年代表提供国家、城市、单位、年龄组别、教练、场地、目标与希望时间。请勿发送儿少个人数据。",
  mailSubject:"RBA｜在地篮球学院合作咨询",
  mailBody:"单位：\n国家／城市：\n成年代表：\n年龄组别：\n教练及场地：\n目标及时间：\n",
  whatsapp:"WhatsApp咨询",email:"电子邮件咨询",
  notice:"本页仅为合作咨询，不代表学院已成立或合资已签约，不接受报名、投资、付款或预约。在地运营须完成书面协议、必要许可、法律及财务审查与儿少安全安排。RBA现行日本规章及契约关系维持不变。"
 },
 ko:{
  title:"지역과 함께 더 나은 농구 문화를 만듭니다.",
  description:"아시아의 유소년 농구 아카데미 협력, 코치 교육 및 연령별 육성 체계를 RBA와 논의하세요.",
  lead:"좋은 아카데미는 훈련을 제공하는 곳을 넘어섭니다. 지역 클럽, 학교, 코치와 함께 모든 아이가 배우고 경기하며 성장할 수 있는 환경을 모색합니다.",
  link:"RBA와 지역 아카데미 만들기",linkBody:"일회성 클리닉을 넘어 장기적인 육성 협력을 논의합니다.",
  ageTitle:"연령별 육성",
  ages:[["U10","농구를 발견하기","즐거움, 기본 움직임, 볼 기술, 소규모 게임. 모든 아이에게 의미 있는 경기 기회를 제공합니다."],["U12","문제 해결 배우기","코트를 읽고 판단하며 공간을 만들고 팀원과 협력합니다. 변화에 대응하는 기술을 기릅니다."],["U15","다음 단계 준비","경기 이해, 개인 육성, 발달에 맞는 근력·체력 훈련, 회복과 자율성을 기릅니다."]],
  cultureTitle:"문화가 육성의 기반입니다",
  pillars:[["마음가짐과 태도","실패를 두려워하기보다 호기심, 존중, 자신감과 실수에서 배우는 태도."],["속도와 판단","변화하는 경기 상황에서 인지, 판단, 실행을 연결하고 기술을 실제 경기에 적용합니다."],["즐거움과 포용","다양한 배경과 능력의 아이들을 환영하고 개인의 필요와 성장을 존중합니다."],["코치 교육","공통 커리큘럼, 관찰, 피드백과 지역 코치의 지속적인 학습."]],
  partnerTitle:"협력 역할 분담안",
  roles:[["RBA","육성 철학, 커리큘럼 설계, 코치 교육, 성장 평가 및 국제 교류 가능성."],["지역 파트너","현지 코치, 적합한 시설, 가족 소통, 운영 및 현지 규정 확인."],["공동 책임","아동 보호, 지도 기준, 연령별 설계, 품질 관리, 투명한 예산과 평가."]],
  phaseTitle:"작게 시작해 장기적으로 성장합니다.",
  phases:["지역의 필요, 참여 접근성, 시설과 코치 자원을 확인합니다.","시범 프로그램의 예산, 역할, 허가와 안전 대책을 서면으로 합의합니다.","참여, 즐거움, 경기 적용, 지도 품질, 재정 지속 가능성을 평가한 뒤 확대를 검토합니다."],
  proofTitle:"RBA 알아보기",proofBody:"기존 육성 철학, 공개 활동 정보와 코치 학습 자료를 확인하세요. 국제 교류와 향후 현지 협력은 개별 검토합니다.",
  proofLinks:["육성 철학","활동 정보","코치 교육","단체 개요·규약"],
  contact:"지역 협력 문의",contactBody:"성인 대표자가 국가, 도시, 단체명, 연령, 코치와 시설, 목표 및 희망 시기를 알려 주세요. 아동의 개인정보는 보내지 마세요.",
  mailSubject:"RBA | 지역 농구 아카데미 협력 문의",
  mailBody:"단체명:\n국가 / 도시:\n성인 대표자:\n연령:\n코치 및 시설:\n목표 및 시기:\n",
  whatsapp:"WhatsApp 상담",email:"이메일 협력 문의",
  notice:"이 페이지는 협력 상담 안내이며 아카데미 설립 또는 합작 계약이 확정되었다는 뜻이 아닙니다. 신청, 투자, 결제 및 예약을 받지 않습니다. 현지 운영은 서면 합의, 필요한 허가, 법률·재정 검토 및 아동 보호 체계를 전제로 합니다. RBA의 현행 일본 규약과 계약 관계는 변경하지 않습니다."
 }
} as const;
export function academyPartnershipPath(locale:Locale){return (locale==="en"?"":"/"+locale)+"/"+route;}
export function academyMetadata(locale:Locale):Metadata{
 const c=copy[locale],canonical=origin+academyPartnershipPath(locale);
 return {title:"RBA GLOBAL ACADEMY | "+c.title,description:c.description,alternates:{canonical,languages:{en:origin+academyPartnershipPath("en"),ja:origin+academyPartnershipPath("ja"),"zh-Hant-TW":origin+academyPartnershipPath("zh-tw"),"zh-Hans-CN":origin+academyPartnershipPath("zh-cn"),ko:origin+academyPartnershipPath("ko"),"x-default":origin+academyPartnershipPath("en")}},openGraph:{title:"RBA GLOBAL ACADEMY | "+c.title,description:c.description,url:canonical,type:"website",images:["/rba-logo-original.jpg"]}};
}
export function AcademyPartnershipLink({locale}:{locale:Locale}){
 const c=copy[locale];
 return <section className={styles.section} aria-labelledby="academy-partnership-link"><div className={styles.sectionHead}><span className={styles.kicker}>RBA GLOBAL ACADEMY / LOCAL DEVELOPMENT</span><h2 id="academy-partnership-link">{c.link}</h2><p>{c.linkBody}</p></div><a className={styles.teamButton} href={academyPartnershipPath(locale)}>{c.contact}<ArrowRight size={18}/></a></section>;
}
export function AcademyPartnership({locale}:{locale:Locale}){
 const c=copy[locale];
 const mail="mailto:riot.training.base@gmail.com?subject="+encodeURIComponent(c.mailSubject)+"&body="+encodeURIComponent(c.mailBody);
 const wa="https://wa.me/818032483703?text="+encodeURIComponent(c.mailSubject+"\n"+c.mailBody);
 const proof=["approach","schedule","d-hub","about/governance"] as const;
 return <SiteFrame locale={locale} languagePage={route}><div className={styles.page}>
 <section className={styles.hero}><a className={styles.breadcrumb} href={localePath(locale,"international")}>← RBA INTERNATIONAL</a><span className={styles.kicker}>RBA GLOBAL ACADEMY / LOCAL DEVELOPMENT</span><Globe2 aria-hidden="true" size={32}/><h1>{c.title}</h1><p>{c.lead}</p><div className={styles.actions}><a className={styles.primary} href="#academy-contact">{c.contact}<ArrowRight size={18}/></a></div><p className={styles.heroNote}>{c.notice}</p></section>
 <section className={styles.section}><div className={styles.sectionHead}><span className={styles.kicker}>01 / PLAYER DEVELOPMENT</span><h2>{c.ageTitle}</h2></div><div className={styles.cards}>{c.ages.map(([age,title,body])=><article className={styles.card} key={age}><span className={styles.cardNo}>{age}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
 <section className={`${styles.section} ${styles.light}`}><div className={styles.sectionHead}><span className={styles.kicker}>02 / CULTURE & COACHING</span><h2>{c.cultureTitle}</h2></div><div className={styles.cardsFour}>{c.pillars.map(([title,body],i)=><article className={styles.card} key={title}><span className={styles.cardNo}>0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
 <section className={styles.section}><div className={styles.sectionHead}><span className={styles.kicker}>03 / PARTNERSHIP MODEL</span><h2>{c.partnerTitle}</h2></div><div className={styles.cards}>{c.roles.map(([title,body])=><article className={styles.card} key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
 <section className={`${styles.section} ${styles.dark}`}><div className={styles.sectionHead}><span className={styles.kicker}>04 / PILOT → REVIEW → GROW</span><h2>{c.phaseTitle}</h2></div><div className={styles.stepList}>{c.phases.map((step,i)=><div className={styles.step} key={step}><b>0{i+1}</b><p>{step}</p></div>)}</div><div className={styles.notice}><ShieldCheck size={20}/><p>{c.notice}</p></div></section>
 <section className={styles.section}><div className={styles.sectionHead}><span className={styles.kicker}>05 / RBA PORTFOLIO</span><h2>{c.proofTitle}</h2><p>{c.proofBody}</p></div><div className={styles.cardsFour}>{proof.map((p,i)=><article className={styles.card} key={p}><a className={styles.teamButton} href={localePath(locale,p)}>{c.proofLinks[i]}<ArrowRight size={16}/></a></article>)}</div></section>
 <section className={styles.cta} id="academy-contact"><div><span className={styles.kicker}>06 / START THE CONVERSATION</span><h2>{c.contact}</h2><p>{c.contactBody}</p><p>Riot Basketball Academy · Sendai, Japan</p></div><div><a href={mail}>{c.email} →</a><p><a href={wa} target="_blank" rel="noopener noreferrer">{c.whatsapp} ↗</a></p><p className={styles.note}>riot.training.base@gmail.com</p></div></section>
 </div></SiteFrame>;
}
