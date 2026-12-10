import { UnitedStrengths } from "./united-strengths";
import { ArrowRight } from "lucide-react";
import { type Locale, localePath } from "./site-frame";
import styles from "./international-pathways.module.css";
import intakeStyles from "./overseas-recruitment.module.css";
import { OverseasEnquiryForm } from "./overseas-enquiry-form";
import { isOverseasEnquiryOpen, type OverseasProgrammeId } from "@/lib/overseas-enquiry";

type Text = Record<Locale, string>;
type Candidate = { id: OverseasProgrammeId; title: Text; date: Text; description: Text; status: Text; subject: string };
const t = (ja:string,en:string,zh:string,ko:string):Text => ({ja,en,"zh-tw":zh,ko});
const c = {
 title:t("海外遠征・海外キャンプ","Overseas tours & camps","海外遠征與訓練營","해외 원정 및 캠프"),
 lead:t("所属チームを変えずに、世界で学ぶ機会を。個人・チーム・指導者の希望を受け付け、開催条件を個別に確認します。","Learn internationally without changing clubs. Players, teams and coaches can enquire; we confirm programme conditions individually.","不需變更所屬球隊，也能到世界學習。球員、球隊與教練皆可洽詢，我們將個別確認活動條件。","소속 팀을 바꾸지 않고 세계에서 배우세요. 개인, 팀, 지도자의 문의를 받고 프로그램 조건을 개별 확인합니다."),
 status:t("開催調整中・相談受付","In planning · enquiries","規劃中・接受洽詢","기획 중 · 문의 접수"),
 noPay:t("お問い合わせは無料です。予約・参加確定・契約・決済は発生しません。日程、対象、費用、引率、安全管理等は正式案内時に確認します。","Enquiries are free and create no booking, admission, contract or payment. Dates, eligibility, cost, supervision and safety arrangements must be confirmed before formal registration.","免費洽詢不代表預約、錄取、契約或付款。日期、資格、費用、帶隊及安全安排須在正式報名前確認。","문의는 무료이며 예약, 참가 확정, 계약 또는 결제가 발생하지 않습니다. 일정, 대상, 비용, 인솔 및 안전 조건은 정식 신청 전에 확인합니다."),
 enquiry:t("無料で相談する","Send a free enquiry","免費洽詢","무료 문의"),
 process:t("正式参加までの流れ","Before formal participation","正式參加前的流程","정식 참가까지의 절차"),
 steps:[
 t("1. 目的・希望時期・年代・人数を共有","1. Share goals, dates, age group and group size","1. 提供目的、時間、年齡與人數","1. 목적, 일정, 연령 및 인원 공유"),
 t("2. 主催者・会場・参加資格・引率と安全管理を確認","2. Verify host, venue, eligibility, supervision and safeguarding","2. 確認主辦、場地、資格、帶隊與安全管理","2. 주최, 장소, 참가 자격, 인솔 및 안전 확인"),
 t("3. 参加費・取消条件・旅行契約を区分して書面提示","3. Document programme fees, cancellation terms and separate travel contracts","3. 書面說明活動費、取消條件及獨立旅行契約","3. 프로그램 비용, 취소 조건 및 별도 여행 계약을 서면 안내"),
 t("4. 条件確認・保護者同意後に正式申込と個別決済をご案内","4. After eligibility and guardian consent, provide formal registration and individual payment instructions","4. 資格與監護人同意確認後，提供正式報名與個別付款指引","4. 자격 및 보호자 동의 확인 후 정식 신청과 개별 결제 안내")
 ],
 travel:t("航空券・宿泊・移動などの旅行サービスは必要な資格を有する事業者との契約区分を確認します。RBAの指導・大会参加費とは区別します。","Flights, accommodation and transfers must be arranged under the appropriate contracts with qualified travel providers. These are separate from RBA coaching and event fees.","航班、住宿與交通須確認由合資格旅遊業者依適當契約安排，並與RBA指導及賽事費用分開。","항공편, 숙박 및 이동은 자격을 갖춘 여행 사업자와의 적절한 계약을 확인하며 RBA 지도·대회 비용과 구분합니다."),
 details:t("開催予定一覧へ","View programme calendar","查看活動日程","프로그램 일정 보기")
};
const closed=t("今回の遠征受付終了","This tour is closed","本次遠征已停止受理","이번 원정 접수 종료");
const details=t("海外遠征・海外キャンプの詳細へ","Explore overseas tours & camps","查看海外遠征與訓練營","해외 원정 및 캠프 상세보기");
const candidates: Candidate[] = [
 {id:"china-haikou-2027",title:t("中国・海南島 HKIS 国際大会","HKIS Hawks Invitational · Hainan, China","中國海南 HKIS 國際邀請賽","중국 하이난 HKIS 국제 초청대회"),date:t("2027年5月13〜16日（大会日程）","13–16 May 2027 (event dates)","2027年5月13–16日（賽事日期）","2027년 5월 13–16일(대회 일정)"),description:t("日本発選手団の編成候補。U12男子を第一候補に、U14男女も検討。主催者との参加枠、資格、総費用、宿泊、取消条件は確認中。所属を変えずに国際試合に挑む機会です。","Proposed Japan-based delegation; U12 boys preferred, U14 boys or girls also considered. Entry, eligibility, total costs, accommodation and cancellation terms are pending. An international competition opportunity without changing clubs.","日本出發球員團規劃，以U12男子優先，亦考慮U14男女。名額、資格、總費用、住宿及取消條件待確認。無需轉隊即可探索國際比賽機會。","일본 출발 선수단 후보. U12 남자 우선, U14 남녀도 검토. 참가 자리, 자격, 총비용, 숙박 및 취소 조건 확인 중. 소속을 유지하며 국제경기를 경험할 기회입니다."),status:c.status,subject:"HKIS Haikou 2027"},
 {id:"usa-development-2027",title:t("米国・オハイオ ISA 育成遠征","ISA Ohio development camp · USA","美國俄亥俄 ISA 培育遠征","미국 오하이오 ISA 육성 원정"),date:t("2027年8月2〜8日（候補）","2–8 August 2027 (proposed)","2027年8月2–8日（暫定）","2027년 8월 2–8일(후보)"),description:t("13〜17歳・8〜12名、6泊・5日間の指導を検討。現地コーチとの練習、実戦、個別フィードバックを想定。引率費、会場、宿泊、安全管理、総額は未確定。","Proposed ages 13–17, 8–12 players, six nights and five training days with local coaches, live play and individual feedback. Chaperone costs, venues, accommodation, safeguarding and total price are unconfirmed.","暫定13–17歲、8–12名、六晚五日訓練，含實戰與個別回饋。帶隊費用、場地、住宿、安全安排及總價未確認。","13–17세 8–12명, 6박 5일 훈련, 실전과 개인 피드백을 검토 중. 인솔 비용, 시설, 숙박, 안전 및 총액 미확정."),status:c.status,subject:"ISA Ohio 2027"},
 {id:"korea-iyibs-2027",title:t("韓国・仁川 IYIBS 国際大会","Incheon IYIBS tournament, Korea","韓國仁川 IYIBS 國際賽","인천 IYIBS 국제대회"),date:t("2027年1月29〜31日（大会日程）","29–31 Jan 2027 (event dates)","2027年1月29–31日（賽事日期）","2027년 1월 29–31일(대회 일정)"),description:t("RBAの参加調整期限（12月4日）を経過し、仮枠・ホテル確保は解除済み。今回の新規受付・決済は行いません。","The RBA decision deadline (4 Dec) has passed; provisional places and hotel holds were released. No new registration or payment for this tour.","RBA參加決定期限（12月4日）已過，暫留名額及飯店已解除。本次不接受新報名或付款。","RBA 참가 결정 기한(12월 4일)이 지나 임시 참가 자리와 호텔 확보가 해제되었습니다. 이번 원정의 신규 신청 및 결제를 받지 않습니다."),status:closed,subject:"Incheon IYIBS 2027"},
 {id:"korea-future-exchange",title:t("韓国・今後の日韓育成交流","Korea · future youth development exchange","韓國・未來日韓培育交流","한국 · 향후 한일 육성 교류"),date:t("時期未定","Dates pending","日期未定","일정 미정"),description:t("今回のIYIBSとは別の合同練習・交流企画について、成人代表者から相談を受け付けます。","Enquiries from adult representatives about future joint practices and exchanges, separate from IYIBS.","接受成年代表洽詢未來聯合訓練與交流，與本次IYIBS分開。","이번 IYIBS와 별도로 향후 합동 훈련과 교류에 대해 성인 대표자의 문의를 받습니다."),status:c.status,subject:"Future Korea youth exchange"},
 {id:"penang-camp-planning",title:t("マレーシア・ペナン国際育成キャンプ","Penang international development camp, Malaysia","馬來西亞檳城國際培育營","말레이시아 페낭 국제 육성 캠프"),date:t("2027年・時期未定","2027 · timing pending","2027年・日期未定","2027년 · 일정 미정"),description:t("国籍を問わないジュニア育成交流の企画候補。会場、日程、対象、費用は調整中。","A proposed international youth development camp. Venue, dates, eligibility and fees remain unconfirmed.","不限國籍的青少年培育營規劃。場地、日期、資格及費用未確認。","국적 제한 없는 유소년 육성 캠프 기획안. 장소, 일정, 대상 및 비용 미확정."),status:c.status,subject:"Penang camp 2027"},
 {id:"taiwan-exchange-planning",title:t("台湾・国際育成交流","Taiwan youth development exchange","台灣青少年培育交流","대만 유소년 육성 교류"),date:t("2027年・時期未定","2027 · timing pending","2027年・日期未定","2027년 · 일정 미정"),description:t("交流試合・クリニック等の企画候補。主催者、対象、日程、費用は未確定。","Proposed exchanges and clinics; host, eligibility, dates and fees are unconfirmed.","交流賽及訓練課程規劃；主辦、資格、日期與費用未確認。","교류 경기 및 클리닉 기획안. 주최, 대상, 일정 및 비용 미확정."),status:c.status,subject:"Taiwan youth exchange 2027"},
];
const regionalChoices: {id:OverseasProgrammeId;label:Text}[] = [
 {id:"malaysia-kl-exchange",label:t("マレーシア・クアラルンプール育成交流","Kuala Lumpur development exchange","吉隆坡培育交流","쿠알라룸푸르 육성 교류")},
 {id:"philippines-development",label:t("フィリピン育成交流","Philippines development exchange","菲律賓培育交流","필리핀 육성 교류")},
 {id:"guam-development",label:t("グアム育成交流","Guam development exchange","關島培育交流","괌 육성 교류")},
 {id:"southeast-asia-development",label:t("東南アジア（タイ・ベトナム・シンガポール）","Southeast Asia (Thailand, Vietnam, Singapore)","東南亞（泰國、越南、新加坡）","동남아시아(태국·베트남·싱가포르)")},
 {id:"hong-kong-development",label:t("香港育成交流","Hong Kong development exchange","香港培育交流","홍콩 육성 교류")},
 {id:"oceania-development",label:t("オセアニア育成交流","Oceania development exchange","大洋洲培育交流","오세아니아 육성 교류")},
 {id:"uae-development",label:t("UAE育成交流","UAE development exchange","阿聯酋培育交流","UAE 육성 교류")},
 {id:"brazil-development",label:t("ブラジル育成交流構想","Brazil development exchange concept","巴西培育交流構想","브라질 육성 교류 구상")},
 {id:"europe-development",label:t("欧州育成交流構想","Europe development exchange concept","歐洲培育交流構想","유럽 육성 교류 구상")},
];
const regionalHeading=t("その他の地域・遠征候補","More destinations and travel interests","其他地區與遠征意向","기타 지역 및 원정 관심");
const regionalNote=t("以下は国・地域別の無料相談先です。開催・提携・参加枠の確約はありません。","These are enquiry categories only, not confirmed events, partnerships or reserved places.","以下僅為按地區分類的免費洽詢；不代表活動、合作或名額已確定。","아래는 지역별 문의 항목이며 개최, 제휴 또는 참가 자리가 확정된 것은 아닙니다.");
const inboundHeading=t("日本での国際交流・既存の公式案内","International experiences in Japan and official programme information","日本國際交流與現有官方活動資訊","일본 국제 교류 및 기존 공식 프로그램");
const inboundNote=t("既存の募集・相談ページへご案内します。各ページの最新条件を確認し、既に申込済みの方は再登録・再決済しないでください。","Use existing official pathways, check the latest conditions and do not register or pay twice.","請使用現有官方入口確認最新條件；已報名者請勿重複登記或付款。","기존 공식 안내에서 최신 조건을 확인하고 이미 신청한 경우 다시 신청하거나 결제하지 마세요.");
const jpOnly=t("日本語の既存公式案内","Existing official information (Japanese)","現有官方資訊（日文）","기존 공식 안내(일본어)");
const existingRoutes = [
 {label:t("台北・育成クリニック 2026","Taipei development clinics 2026","台北培育課程 2026","타이베이 육성 클리닉 2026"),href:"/ja/events/taipei-development-clinic-2026"},
 {label:t("沖縄国際ユースキャンプ 2026","Okinawa international youth camp 2026","沖繩國際青少年營 2026","오키나와 국제 유소년 캠프 2026"),href:"/ja/events/okinawa-international-camp-2026"},
 {label:t("神戸・グアム育成交流 2027","Kobe–Guam development exchange 2027","神戶・關島培育交流 2027","고베·괌 육성 교류 2027"),href:"/ja/events/kobe-boys-u14-exchange-2027"},
 {label:t("RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027"),href:"/ja/international/rizehope-japan-2027"},
 {label:t("千葉・神崎 育成キャンプ 2027","Chiba development camp 2027","千葉培育營 2027","지바 육성 캠프 2027"),href:"/ja/events/chiba-development-camp-2027"},
];
const winterClosed=t("2026年マレーシア冬季大会：新規募集・集金停止。","Malaysia winter tournament 2026: new recruitment and collection suspended.","2026馬來西亞冬季賽：停止新招募及收款。","2026 말레이시아 겨울 대회: 신규 모집 및 수금 중단.");
const general=t("その他の国・地域／個人・チーム・指導者","Other destinations / players, teams or coaches","其他國家與地區／球員、球隊或教練","기타 국가·지역 / 선수·팀·지도자");
const faq=[
 [t("所属チームを移籍する必要はありますか？","Do I need to change clubs?","需要轉換所屬球隊嗎？","소속 팀을 변경해야 하나요?"),t("いいえ。個別の参加条件・所属先の必要な手続きは正式募集時に確認します。","No. Programme eligibility and any required club permissions will be checked before formal registration.","不需要。正式報名前會確認資格及所屬球隊要求的手續。","아닙니다. 참가 자격과 소속 팀의 필요한 절차는 정식 모집 시 확인합니다.")],
 [t("費用と前金はいつ決まりますか？","When will fees and deposits be confirmed?","費用與訂金何時確認？","비용과 계약금은 언제 확정되나요?"),t("日程・主催者・定員・引率・旅行契約等の確定後、含まれるもの・含まれないもの、返金条件と一緒に書面で案内します。相談時に決済はありません。","After dates, hosts, capacity, supervision and travel contracts are confirmed, we will provide written fees, inclusions, exclusions and refund terms. No payment at enquiry.","日期、主辦方、名額、帶隊與旅行契約確認後，將以書面說明費用、包含與不包含項目及退款條件。洽詢不收款。","일정, 주최, 정원, 인솔 및 여행 계약 확정 후 포함·불포함 항목과 환불 조건을 서면 안내합니다. 문의 시 결제는 없습니다.")],
 [t("保護者が同行しない場合は？","Can a child travel without a parent?","家長不同行可以嗎？","보호자가 동행하지 않아도 되나요?"),t("引率責任者、監督体制、緊急連絡、保険、保護者同意等の条件を確認し、企画ごとに判断します。現時点で単独渡航を保証するものではありません。","This depends on verified supervision, emergency contacts, insurance and guardian consent. Independent travel is not guaranteed.","須確認帶隊責任人、監督安排、緊急聯絡、保險及監護人同意，依活動判斷；不保證可單獨旅行。","인솔 책임자, 감독, 비상 연락, 보험, 보호자 동의 등을 확인하여 프로그램별로 판단합니다. 단독 여행을 보장하지 않습니다.")],
 [t("すでに希望登録しました。","I already registered interest.","我已登記意向。","이미 의향 등록을 했습니다."),t("再登録は不要です。以前の確認メールに返信してください。","Please reply to your previous confirmation email instead of registering again.","請回覆先前的確認郵件，無需重新登記。","재등록할 필요 없이 이전 확인 이메일에 회신해 주세요.")]
] as const;
export function OverseasRecruitment({locale,compact=false,nativeEnabled=false,initialProgramme}:{locale:Locale;compact?:boolean;nativeEnabled?:boolean;initialProgramme?:string}){
 const lang=locale;
 if(compact)return <section id="overseas-recruitment" className="section-pad" aria-labelledby="overseas-recruitment-title"><div className={intakeStyles.teaser}><p className="section-index">RBA UNITED / INTERNATIONAL DEVELOPMENT</p><h2 id="overseas-recruitment-title">{c.title[lang]}</h2><p>{c.lead[lang]}</p><p>{c.noPay[lang]}</p><a className="button button-dark" href={localePath(locale,"international/overseas")}>{details[lang]} <ArrowRight size={18}/></a></div></section>;
 const options=[...candidates.filter(p=>isOverseasEnquiryOpen(p.id)).map(p=>({id:p.id,label:p.title[lang]})),...regionalChoices.filter(p=>isOverseasEnquiryOpen(p.id)).map(p=>({id:p.id,label:p.label[lang]})),{id:"other-overseas-enquiry",label:general[lang]}];
 return <section id="overseas-recruitment" className={`section-pad ${styles.intentSection}`} aria-labelledby="overseas-recruitment-title">
  <div className="section-head"><div><p className="section-index">RBA UNITED / INTERNATIONAL DEVELOPMENT</p><h2 id="overseas-recruitment-title">{c.title[lang]}</h2></div></div>
  <p className={styles.intentLead}>{c.lead[lang]}</p><p>{c.noPay[lang]}</p>
  <UnitedStrengths locale={locale} showLink={false}/>
  <div className={styles.pathGrid}>{candidates.map(p=><article key={p.id} className={styles.pathCard}><span className={styles.pathTag}>{p.status[lang]}</span><h3>{p.title[lang]}</h3><p><strong>{p.date[lang]}</strong></p><p>{p.description[lang]}</p>{isOverseasEnquiryOpen(p.id)?<a className={styles.pathAction} href={localePath(locale,"international/overseas")+"?programme="+encodeURIComponent(p.id)+"#overseas-enquiry"}>{c.enquiry[lang]} <ArrowRight size={18} aria-hidden="true"/></a>:<p className={intakeStyles.closed}>{closed[lang]}</p>}</article>)}</div>
  <section className={intakeStyles.faq} aria-labelledby="overseas-regional-heading"><h3 id="overseas-regional-heading">{regionalHeading[lang]}</h3><p>{regionalNote[lang]}</p><ul className={intakeStyles.regionList}>{regionalChoices.map(p=><li key={p.id}><a href={localePath(locale,"international/overseas")+"?programme="+encodeURIComponent(p.id)+"#overseas-enquiry"}>{p.label[lang]}</a></li>)}</ul><p className={intakeStyles.closed}>{winterClosed[lang]}</p></section>
  <OverseasEnquiryForm locale={locale} options={options} policyHref={localePath(locale,"policies")} nativeEnabled={nativeEnabled} initialProgramme={initialProgramme}/>
  <div style={{marginTop:32}}><h3>{c.process[lang]}</h3><ol>{c.steps.map((step,i)=><li key={i} style={{marginBottom:8,listStyle:"none"}}>{step[lang]}</li>)}</ol><p>{c.travel[lang]}</p><p style={{marginTop:16}}><a href={localePath(locale,"schedule")}>{c.details[lang]} →</a></p></div>
  <section className={intakeStyles.faq} aria-labelledby="existing-international-heading"><h3 id="existing-international-heading">{inboundHeading[lang]}</h3><p>{inboundNote[lang]}</p><ul className={intakeStyles.regionList}>{existingRoutes.map(item=><li key={item.href}><a href={item.href}>{item.label[lang]}{locale!=="ja"&&<> · {jpOnly[lang]}</>}</a></li>)}</ul><p><a className="button button-dark" href={localePath(locale,"international/japan-experience")}>{({ja:"海外チームの日本遠征相談",en:"Plan a team visit to Japan","zh-tw":"球隊赴日交流洽詢",ko:"일본 팀 방문 문의"})[lang]} <ArrowRight size={18}/></a></p><p><a href={localePath(locale,"united")}>RBA UNITED</a> · <a href={localePath(locale,"connect")}>RBA CONNECT</a></p></section>
  <div className={intakeStyles.faq}><h3>FAQ</h3>{faq.map(([q,a])=><details key={q.en}><summary>{q[lang]}</summary><p>{a[lang]}</p></details>)}</div>
 </section>;
}
