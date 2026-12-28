import { isNagoRegistrationOpen } from "@/lib/nago-clinic-2026";
import type {Metadata} from "next";
import Image from "next/image";
import {SiteFrame} from "./site-frame";
import {MobileCtaBar} from "./mobile-cta-bar";
type Lang="en"|"zh-tw"|"zh-cn"|"ko";
const slug="events/okinawa-unify-clinic-2026-12-21";
const jp="/ja/"+slug;
const times=["18:00–18:15","18:15–18:35","18:35–18:55","18:55–19:05","19:05–19:25","19:25–19:45","19:45–19:50","19:50–20:20","20:20–20:30"];
const copy={
 en:{
 title:"Modern basketball fundamentals — Nago clinic",lead:"150 minutes of movement, individual skills, decision-making and team play. An original RBA youth programme drawing on public WABC coach education resources.",
 date:"Monday, 21 December 2026 · 18:00–20:30 JST",venue:"Kushi Gymnasium · 200 Kushi, Nago, Okinawa",audience:"Grades 4–9, boys and girls, regardless of club · capacity 30",fee:"JPY 3,850 per player (tax included)",coach:"Masato Nishio, RBA representative",parking:"Approx. 20 parking spaces; please share rides where possible.",parents:"Parents may observe from the designated area, subject to venue rules.",checkin:"Check-in approximately 17:30–17:55; programme 18:00–20:30; venue cleared by 21:00.",
 details:"Event details",programme:"Programme and learning outcomes",cohost:"Our co-host",partner:"UNIFY OKINAWA is a boys' U15 club in Nago that encourages independent thinking and balancing school, sleep and sport. This co-hosted clinic is open to eligible girls and boys from any team.",
 aims:"Develop body control, ball skills and reading defenders and teammates together. Move between focused skill practice, defended tasks and small-sided games. Observe decisions, off-ball movement, defending and transitions rather than points or wins alone.",
 age:"For elementary players, start with manageable distances, speeds and simple rules, and rotate roles. Junior-high players progress toward defensive pressure and time/space constraints. No forced long-range shooting or hard contact. Activities are adjusted for skill level, health, available baskets and staffing.",
 kitTitle:"What to bring and safety",kit:"Indoor basketball shoes, sportswear, drinks, towel and a usual ball if available. Discuss health concerns or injuries in advance. Stop and inform staff if pain, dizziness or unusual fatigue occurs; extra water breaks are allowed.",
 payment:"Registration and payment",payText:"A guardian completes one Stripe registration per player with contact details, player name, grade and participation consent, then pays JPY 3,850. No separate preliminary form or reference number is needed. RBA checks the payment and registration and emails the participation guidance. If already paid, do not pay again. If you submitted an old form and are unsure about payment, contact RBA first.",
 refunds:"Photo/video publication consent is optional and separate. Full refund if eligibility cannot be met or if cancelled before the event by the organiser or force majeure; after partial delivery, refund the unprovided portion. Participant cancellation follows the stated terms; if no individual cancellation charge was disclosed in advance, no charge is collected.",
 reference:"Public WABC Mini-Basketball and Level 1 resources and the 2025 Coach Development Project inform the programme. This is not an official WABC certified course.",
 entry:"Official registration & payment (Japanese)",closed:"New registration has ended",contact:"Ask RBA (free enquiry)",terms:"Participation, cancellation, privacy and legal terms (Japanese)",
 schedule:[["Movement fundamentals","Safety, dynamic warm-up, acceleration/deceleration, stops, pivots and landing; stable stops and next actions."],["Shooting and finishing","Close-range shooting, catch footwork and finishing on both sides; choose according to defenders."],["Dribble drive and 1-on-1","Read closeouts, vary speed, attack and recover; create space and make defensive decisions."],["Recovery","Hydration, health check and review."],["Ball movement and spacing","Scan before receiving, cut after passing, maintain width and depth; create passing lanes."],["Advantage basketball","2-on-1 to 2-on-2; read help, select passes, drives or shots; defend and recover."],["Recovery","Hydration and preparation for game tasks."],["Small-sided games","3-on-3 with short rotations, spacing, cuts, advantages, man-to-man and transitions; progress to free play."],["Reflection","Cool down, explain a successful decision and one next practice goal."]]
 },
 "zh-tw":{
 title:"現代籃球基本功｜名護培育課程",lead:"150分鐘結合身體控制、個人技術、判斷及團隊配合。參考WABC公開教練教育資料的RBA原創青少年課程。",
 date:"2026年12月21日（一）18:00–20:30 日本時間",venue:"久志體育館｜沖繩縣名護市久志200",audience:"小四至國三・男女不限球隊｜定員30人",fee:"每位球員3,850日圓（含稅）",coach:"RBA代表 西尾優人",parking:"約20個停車位，請盡量共乘。",parents:"家長可在指定區域觀課，須遵守場館規定。",checkin:"預計17:30–17:55報到，18:00–20:30訓練，21:00前撤場。",
 details:"活動概要",programme:"詳細課程與學習目標",cohost:"共同主辦夥伴",partner:"UNIFY OKINAWA是名護市的男子U15籃球俱樂部，重視自主思考及學業、睡眠與運動的平衡。本次活動向符合年齡條件的男女球員開放，不限所屬球隊。",
 aims:"將身體控制、球技及觀察對手和隊友的判斷一起培養。透過技術練習、有防守的任務及少人數比賽反覆實踐；觀察判斷、無球移動、防守及攻守轉換，不只計算得分與勝負。",
 age:"小學生從適當距離、速度及簡單規則開始，輪換角色。國中生逐步增加防守壓力與時間、空間限制。不強求遠距離投籃或激烈碰撞。依程度、健康、籃框及人員調整。",
 kitTitle:"攜帶物品與安全",kit:"室內球鞋、運動服、飲品、毛巾及可攜帶時的慣用球。傷病請事先諮詢；疼痛、暈眩或異常疲勞時停止並告知工作人員，可隨時補水。",
 payment:"報名與付款",payText:"家長為每位球員在Stripe填寫一次聯絡資料、球員姓名、年級及參加同意，支付3,850日圓。不需另填初步表單或申請編號。RBA核對付款及報名後以電郵寄送參加通知。已付款請勿再次付款；若曾填舊表單且不清楚付款狀態，請先聯絡RBA。",
 refunds:"照片及影片公開同意另行自願確認。無法符合參加條件、主辦方或不可抗力於活動前取消時全額退款；活動開始後部分取消則退還未提供部分。參加者取消依已告知條款；未事先提示個別取消費時不收取。",
 reference:"課程參考WABC Mini-Basketball、Level 1及2025年教練教育計畫等公開資料；並非WABC官方認證課程。",
 entry:"前往官方報名與付款（日文）",closed:"新報名已結束",contact:"免費聯絡RBA",terms:"參加、取消、隱私及法定資訊（日文）",
 schedule:[["身體基本功","安全確認、動態熱身、加減速、停止、轉軸及落地，練習穩定停止後的下一步。"],["投籃與終結","近距投籃、接球腳步及左右終結，依防守位置選擇。"],["運球突破與1對1","閱讀防守、變速突破、保持防守距離及回防。"],["休息","補水、健康確認及回顧。"],["傳球與空間","接球前觀察、傳球後切入、寬度與深度、創造傳球路線。"],["人數優勢","2對1至2對2，閱讀協防，選擇傳球、突破或投籃；防守協助與回位。"],["休息","補水及確認比賽任務。"],["少人數比賽","3對3短輪換、空間、切入、人數優勢、盯人防守及轉換，最後自由比賽。"],["回顧","緩和運動，說出一次成功的判斷及下一個練習目標。"]]
 },
 "zh-cn":{
 title:"现代篮球基本功｜名护培育课程",lead:"150分钟结合身体控制、个人技术、判断及团队配合。参考WABC公开教练教育资料的RBA原创青少年课程。",
 date:"2026年12月21日（一）18:00–20:30 日本时间",venue:"久志体育馆｜冲绳县名护市久志200",audience:"小学四年级至初三·男女不限球队｜定员30人",fee:"每位球员3,850日元（含税）",coach:"RBA代表 西尾优人",parking:"约20个停车位，请尽量拼车。",parents:"家长可在指定区域观课，须遵守场馆规定。",checkin:"预计17:30–17:55报到，18:00–20:30训练，21:00前撤场。",
 details:"活动概要",programme:"详细课程与学习目标",cohost:"共同主办伙伴",partner:"UNIFY OKINAWA是名护市的男子U15篮球俱乐部，重视自主思考及学业、睡眠与运动的平衡。本次活动向符合年龄条件的男女球员开放，不限所属球队。",
 aims:"将身体控制、球技及观察对手和队友的判断一起培养。通过技术练习、有防守的任务及少人数比赛反复实践；观察判断、无球移动、防守及攻守转换，不只计算得分与胜负。",
 age:"小学生从适当距离、速度及简单规则开始，轮换角色。初中生逐步增加防守压力与时间、空间限制。不强求远距离投篮或激烈碰撞。依程度、健康、篮筐及人员调整。",
 kitTitle:"携带物品与安全",kit:"室内球鞋、运动服、饮品、毛巾及可携带时的惯用球。伤病请事先咨询；疼痛、眩晕或异常疲劳时停止并告知工作人员，可随时补水。",
 payment:"报名与付款",payText:"家长为每位球员在Stripe填写一次联系资料、球员姓名、年级及参加同意，支付3,850日元。不需另填初步表单或申请编号。RBA核对付款及报名后以电子邮件发送参加通知。已付款请勿再次付款；若曾填旧表单且不清楚付款状态，请先联系RBA。",
 refunds:"照片及视频公开同意另行自愿确认。无法符合参加条件、主办方或不可抗力于活动前取消时全额退款；活动开始后部分取消则退还未提供部分。参加者取消依已告知条款；未事先提示个别取消费时不收取。",
 reference:"课程参考WABC Mini-Basketball、Level 1及2025年教练教育计划等公开资料；并非WABC官方认证课程。",
 entry:"前往官方报名与付款（日文）",closed:"新报名已结束",contact:"免费联系RBA",terms:"参加、取消、隐私及法定信息（日文）",
 schedule:[["身体基本功","安全确认、动态热身、加减速、停止、转轴及落地，练习稳定停止后的下一步。"],["投篮与终结","近距投篮、接球脚步及左右终结，依防守位置选择。"],["运球突破与1对1","阅读防守、变速突破、保持防守距离及回防。"],["休息","补水、健康确认及回顾。"],["传球与空间","接球前观察、传球后切入、宽度与深度、创造传球路线。"],["人数优势","2对1至2对2，阅读协防，选择传球、突破或投篮；防守协助与回位。"],["休息","补水及确认比赛任务。"],["少人数比赛","3对3短轮换、空间、切入、人数优势、盯人防守及转换，最后自由比赛。"],["回顾","缓和运动，说出一次成功的判断及下一个练习目标。"]]
 },
 ko:{
 title:"현대 농구의 기본기 — 나고 육성 클리닉",lead:"신체 조절, 개인 기술, 판단 및 팀 플레이를 연결하는 150분. WABC 공개 코치 교육 자료를 참고한 RBA 자체 육성 프로그램입니다.",
 date:"2026년 12월 21일(월) 18:00–20:30 일본 시간",venue:"구시 체육관 · 오키나와현 나고시 구시 200",audience:"초4~중3 남녀, 소속팀 무관 · 정원 30명",fee:"선수 1인 3,850엔(세금 포함)",coach:"RBA 대표 니시오 마사토",parking:"주차 약 20대, 가능한 한 함께 이동해 주세요.",parents:"시설 규정에 따라 지정된 장소에서 보호자 참관이 가능합니다.",checkin:"접수 예정 17:30–17:55, 지도 18:00–20:30, 21:00까지 철수.",
 details:"행사 개요",programme:"세부 프로그램 및 학습 목표",cohost:"공동 주최",partner:"UNIFY OKINAWA는 나고시의 남자 U15 농구 클럽으로, 스스로 생각하는 힘과 학업·수면·운동의 균형을 중시합니다. 이번 클리닉은 해당 연령의 모든 팀 남녀 선수에게 열려 있습니다.",
 aims:"신체 조절과 볼 기술, 상대와 동료를 읽는 판단을 함께 발전시킵니다. 기술 훈련, 수비가 있는 과제, 소규모 게임을 반복하며 득점과 승패뿐 아니라 판단, 오프볼 움직임, 수비, 공수 전환을 관찰합니다.",
 age:"초등 선수는 적절한 거리·속도·간단한 규칙부터 시작하고 역할을 교대합니다. 중학생은 수비 압력 및 시간·공간 제약을 단계적으로 높입니다. 무리한 장거리 슛이나 강한 접촉은 요구하지 않습니다. 숙련도·건강·시설·인력에 따라 조정합니다.",
 kitTitle:"준비물과 안전",kit:"실내 농구화, 운동복, 음료, 수건, 가능하면 평소 사용하는 공. 부상 및 건강 문제는 사전에 문의하세요. 통증·어지럼·심한 피로가 있으면 중단하고 담당자에게 알리세요. 추가 수분 섭취 가능합니다.",
 payment:"참가 신청 및 결제",payText:"보호자가 선수 1인당 한 번 Stripe에서 연락처, 선수 이름, 학년, 참가 동의를 입력하고 3,850엔을 결제합니다. 별도 사전 양식이나 신청 번호는 필요 없습니다. RBA가 결제와 등록을 확인한 후 이메일로 참가 안내를 보냅니다. 이미 결제했다면 재결제하지 마세요. 이전 양식만 제출해 결제 여부가 불명확하면 먼저 문의하세요.",
 refunds:"사진·영상 공개 동의는 별도로 자율 확인합니다. 참가 조건을 충족할 수 없거나 주최 측 사정·불가항력으로 시작 전 취소되면 전액 환불합니다. 시작 후 일부 취소는 미제공분 환불. 참가자 취소는 사전 안내 규정에 따르며 개별 취소료를 미리 안내하지 않은 경우 부과하지 않습니다.",
 reference:"WABC Mini-Basketball, Level 1 및 2025 코치 교육 프로젝트 공개 자료를 참고하며, WABC 공식 인증 과정은 아닙니다.",
 entry:"공식 신청·결제 (일본어)",closed:"신규 접수 종료",contact:"RBA 무료 문의",terms:"참가·취소·개인정보·법적 고지(일본어)",
 schedule:[["신체 기본기","안전 확인, 동적 준비운동, 가속·감속, 정지, 피벗 및 착지 후 다음 동작."],["슈팅과 마무리","근거리 슛, 캐치 풋워크, 양쪽 마무리와 수비에 따른 선택."],["드리블 돌파와 1대1","클로즈아웃 읽기, 속도 변화, 거리 조절과 수비 회복."],["회복","수분 섭취, 건강 확인 및 전반 리뷰."],["패스와 스페이싱","받기 전 관찰, 패스 후 컷, 폭과 깊이 및 패스 길 만들기."],["수적 우위","2대1에서 2대2, 도움 수비 읽기, 패스·돌파·슛 선택 및 수비 회복."],["회복","수분 섭취 및 게임 과제 확인."],["소규모 게임","3대3 짧은 교대, 스페이싱, 컷, 수적 우위, 맨투맨과 전환 후 자유 게임."],["돌아보기","정리운동, 성공한 판단과 다음 훈련 목표 설명."]]
 }
} as const;
const langs={ja:"https://riotbasketballacademy.com/ja/"+slug,en:"https://riotbasketballacademy.com/"+slug,"zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/"+slug,"zh-Hans":"https://riotbasketballacademy.com/zh-cn/"+slug,ko:"https://riotbasketballacademy.com/ko/"+slug};
export function nagoMetadata(locale:Lang):Metadata{const c=copy[locale];return {title:c.title+" | RBA × UNIFY OKINAWA",description:c.lead,alternates:{canonical:locale==="en"?langs.en:locale==="ko"?langs.ko:locale==="zh-cn"?langs["zh-Hans"]:langs["zh-Hant-TW"],languages:langs}}}
export function LocalizedNagoClinic({locale}:{locale:Lang}){
 const c=copy[locale],open=isNagoRegistrationOpen(new Date().getTime());
 const entry=open?jp+"#entry":(locale==="en"?"":"/"+locale)+"/contact";
 return <SiteFrame locale={locale} languagePage={slug}><article className="bg-[#F5F2EA] text-[#121110]"><header className="bg-[#121110] text-white px-5 py-12"><div className="mx-auto max-w-5xl"><div className="flex items-center gap-5"><Image src="/rba-logo-original.jpg" alt="RBA" width={54} height={76}/><span aria-hidden="true">×</span><Image src="/unify-okinawa-profile-logo.svg" alt="UNIFY OKINAWA" width={76} height={76} unoptimized/></div><p className="mt-5 text-sm font-bold">RBA × UNIFY OKINAWA / CLINIC</p><h1 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-black">{c.title}</h1><p className="mt-4 leading-7">{c.lead}</p><p className="mt-4 font-bold">{c.date}</p><p className="mt-2 font-bold">{c.fee}</p><a className="mt-5 inline-flex min-h-12 items-center bg-white px-5 py-3 font-bold text-[#121110]" href={entry}>{open?c.entry:c.closed} →</a></div></header>
 <section className="mx-auto max-w-5xl px-5 py-8"><h2 className="text-2xl font-black">{c.details}</h2><div className="mt-4 grid gap-3 sm:grid-cols-2">{[c.date,c.venue,c.audience,c.fee,c.coach,c.parking,c.parents,c.checkin].map(v=><p key={v} className="border border-neutral-300 bg-white p-4">{v}</p>)}</div></section>
 <section className="mx-auto max-w-5xl px-5 py-8"><h2 className="text-2xl font-black">{c.cohost}</h2><p className="mt-3 leading-7">{c.partner}</p><p className="mt-3"><a className="underline" href="https://unify-okinawa.netlify.app/">UNIFY OKINAWA</a> · <a className="underline" href="https://www.instagram.com/unify_okinawa/">Instagram</a></p></section>
 <section className="mx-auto max-w-5xl px-5 py-8"><h2 className="text-2xl font-black">{c.programme}</h2><p className="mt-3 leading-7">{c.aims}</p><p className="mt-3 leading-7">{c.age}</p><ol className="mt-4 grid gap-2">{c.schedule.map(([title,body],i)=><li key={times[i]} className="border border-neutral-300 bg-white p-4"><time className="font-bold">{times[i]}</time><h3 className="mt-1 text-lg font-black">{title}</h3><p className="mt-1 leading-7">{body}</p></li>)}</ol><p className="mt-4 text-sm leading-6">{c.reference} <a className="underline" href="https://about.fiba.basketball/en/wabc-documents">WABC</a></p></section>
 <section className="mx-auto max-w-5xl px-5 py-8"><h2 className="text-2xl font-black">{c.kitTitle}</h2><p className="mt-3 leading-7">{c.kit}</p></section>
 <section id="entry" className="mx-auto max-w-5xl px-5 py-8"><h2 className="text-2xl font-black">{c.payment}</h2><p className="mt-3 leading-7">{open?c.payText:c.closed}</p><p className="mt-3 leading-7">{c.refunds}</p><div className="mt-5 flex flex-wrap gap-3"><a className="inline-flex min-h-12 items-center bg-[#121110] px-5 py-3 font-bold text-white" href={entry}>{open?c.entry:c.contact} →</a><a className="inline-flex min-h-12 items-center border border-black px-5 py-3 font-bold" href="https://form.jotform.com/262590542634055">{c.contact} →</a></div><p className="mt-4 text-sm"><a className="underline" href="/ja/policies">{c.terms}</a> · <a className="underline" href="/ja/cancellation">Cancellation</a> · <a className="underline" href="/ja/privacy">Privacy</a> · <a className="underline" href="/ja/legal">Legal</a></p></section>
 <MobileCtaBar note={c.fee} label={open?c.entry:c.contact} href={entry}/></article></SiteFrame>
}
