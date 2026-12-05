import { ArrowRight } from "lucide-react";
import { type Locale, localePath } from "./site-frame";
import styles from "./international-pathways.module.css";

type Text = Record<Locale, string>;
type Candidate = { id: string; title: Text; date: Text; description: Text; status: Text; subject: string };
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
const candidates: Candidate[] = [
 {id:"korea-iyibs-2027",title:t("韓国・仁川 IYIBS 国際大会","Incheon IYIBS tournament, Korea","韓國仁川 IYIBS 國際賽","인천 IYIBS 국제대회"),date:t("2027年1月28〜31日（遠征候補）","28–31 Jan 2027 (travel candidate)","2027年1月28–31日（遠征候選）","2027년 1월 28–31일(원정 후보)"),description:t("U15男子（予定）。大会1月29〜31日。出場・渡航条件は未確定。","Boys U15 (planned). Tournament 29–31 Jan; entry and travel conditions unconfirmed.","U15男子（預定）。比賽1月29–31日；參賽及旅行條件未確認。","U15 남자(예정). 대회 1월 29–31일, 참가 및 여행 조건 미확정."),status:c.status,subject:"Incheon IYIBS 2027"},
 {id:"penang-camp-planning",title:t("マレーシア・ペナン国際育成キャンプ","Penang international development camp, Malaysia","馬來西亞檳城國際培育營","말레이시아 페낭 국제 육성 캠프"),date:t("2027年・時期未定","2027 · timing pending","2027年・日期未定","2027년 · 일정 미정"),description:t("国籍を問わないジュニア育成交流の企画候補。会場、日程、対象、費用は調整中。","A proposed international youth development camp. Venue, dates, eligibility and fees remain unconfirmed.","不限國籍的青少年培育營規劃。場地、日期、資格及費用未確認。","국적 제한 없는 유소년 육성 캠프 기획안. 장소, 일정, 대상 및 비용 미확정."),status:c.status,subject:"Penang camp 2027"},
 {id:"taiwan-exchange-planning",title:t("台湾・国際育成交流","Taiwan youth development exchange","台灣青少年培育交流","대만 유소년 육성 교류"),date:t("2027年・時期未定","2027 · timing pending","2027年・日期未定","2027년 · 일정 미정"),description:t("交流試合・クリニック等の企画候補。主催者、対象、日程、費用は未確定。","Proposed exchanges and clinics; host, eligibility, dates and fees are unconfirmed.","交流賽及訓練課程規劃；主辦、資格、日期與費用未確認。","교류 경기 및 클리닉 기획안. 주최, 대상, 일정 및 비용 미확정."),status:c.status,subject:"Taiwan youth exchange 2027"},
];
export function OverseasRecruitment({locale}:{locale:Locale}){
 const lang=locale;
 return <section id="overseas-recruitment" className={`section-pad ${styles.intentSection}`} aria-labelledby="overseas-recruitment-title">
  <div className="section-head"><div><p className="section-index">RBA UNITED / INTERNATIONAL DEVELOPMENT</p><h2 id="overseas-recruitment-title">{c.title[lang]}</h2></div></div>
  <p className={styles.intentLead}>{c.lead[lang]}</p><p>{c.noPay[lang]}</p>
  <div className={styles.pathGrid}>{candidates.map(p=><article key={p.id} className={styles.pathCard}><span className={styles.pathTag}>{p.status[lang]}</span><h3>{p.title[lang]}</h3><p><strong>{p.date[lang]}</strong></p><p>{p.description[lang]}</p><a className={styles.pathAction} href={`mailto:riot.training.base@gmail.com?subject=${encodeURIComponent("RBA international enquiry: "+p.subject)}`}>{c.enquiry[lang]} <ArrowRight size={18} aria-hidden="true"/></a></article>)}</div>
  <div style={{marginTop:32}}><h3>{c.process[lang]}</h3><ol>{c.steps.map((step,i)=><li key={i} style={{marginBottom:8,listStyle:"none"}}>{step[lang]}</li>)}</ol><p>{c.travel[lang]}</p><a className="button button-dark" href={localePath(locale,"contact")}>{c.enquiry[lang]} <ArrowRight size={18}/></a><p style={{marginTop:16}}><a href={localePath(locale,"schedule")}>{c.details[lang]} →</a></p></div>
 </section>;
}
