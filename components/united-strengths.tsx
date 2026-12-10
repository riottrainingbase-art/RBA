import { ArrowRight } from "lucide-react";
import { type Locale, localePath } from "./site-frame";

const copy = {
 ja: {
  headline:"才能に、国境はいらない。",
  lead:"海外へ行くこと自体がゴールではありません。違う文化、戦術、スピード、役割に触れ、自分で考え、学びを所属チームへ持ち帰る。それがRBA UNITEDの国際育成です。",
  points:[
   ["01","所属を変えずに挑戦","現在のチームを大切にしながら、企画ごとの個人参加で新しい仲間や環境に出会う。参加資格や所属先の手続きは個別に確認します。"],
   ["02","育成を目的とした実戦","勝敗や肩書だけではなく、判断、スペーシング、技術の実戦への応用を重視。大会・キャンプごとに学習目的と活動内容を確認します。"],
   ["03","国際ネットワークを機会に","海外の主催者・コーチとの関係を生かし、国際大会や合同練習、育成キャンプの機会を探ります。開催・参加枠は確認後に案内します。"],
   ["04","経験を次の成長へ","遠征前に目標を整理し、帰国後に振り返ることを重視。MY HOME COURTとRBA IDを活用して参加履歴を次の挑戦へつなげます。"],
   ["05","保護者が判断できる透明性","対象、費用、選考、引率、安全、保険、取消条件を正式申込前に確認。旅行契約はRBAサービスと区分し、無料相談と正式申込・決済を明確に分けます。"]
  ],
  cta:"海外遠征・育成キャンプの候補を見る", note:"無料相談は予約・参加確定・決済ではありません。募集条件は企画ごとに異なります。"
 },
 en:{
  headline:"Talent Has No Borders.",
  lead:"Travel is not the goal. Encounter different cultures, tactics, speeds and roles, learn to make decisions, and bring that learning back to your home team. That is the purpose of RBA UNITED's international development.",
  points:[
   ["01","Keep your home team","Explore new teammates and environments through individual, programme-based participation. Eligibility and any required club permissions are checked individually."],
   ["02","Competition for development","Prioritise decision-making, spacing and applying skills in live play, not just results or titles. Learning goals and activities are checked for each tournament or camp."],
   ["03","Turn international relationships into opportunities","Explore tournaments, joint practices and development camps through relationships with overseas organisers and coaches. Events and places are announced only after verification."],
   ["04","Bring learning home","Set goals before departure and reflect afterwards. Use MY HOME COURT and RBA ID to connect participation history to future opportunities."],
   ["05","Clarity for families","Verify eligibility, costs, selection, supervision, safety, insurance and cancellation terms before formal registration. Separate travel contracts from RBA services, and free enquiries from registration and payment."]
  ],
  cta:"Explore overseas development opportunities",note:"A free enquiry is not a booking, admission or payment. Conditions vary by programme."
 },
 "zh-tw":{
  headline:"天賦，不受國界限制。",
  lead:"出國本身不是目標。接觸不同文化、戰術、節奏與角色，學習自主判斷，將所學帶回原球隊，才是RBA UNITED國際培育的目的。",
  points:[
   ["01","保留原所屬球隊","透過各項計畫的個人參加方式，接觸新隊友與環境；個別確認參加資格及原球隊所需手續。"],
   ["02","以培育為目的的實戰","重視判斷、空間運用與技術在實戰中的應用，不只看勝負或頭銜。逐項確認賽事與訓練營的學習目標及內容。"],
   ["03","讓國際人脈成為機會","透過海外主辦方與教練的關係，探索國際賽事、聯合訓練及培育營。確認後才公布活動與名額。"],
   ["04","把經驗帶回球隊","重視出發前設定目標及返國後反思。透過MY HOME COURT與RBA ID連結參加紀錄與下一次挑戰。"],
   ["05","讓家長清楚判斷","正式報名前確認資格、費用、選拔、帶隊、安全、保險及取消條件。旅行契約與RBA服務分開，免費洽詢也與正式報名及付款分開。"]
  ],
  cta:"查看海外培育與遠征機會",note:"免費洽詢不代表預約、錄取或付款。各計畫條件不同。"
 },
 ko:{
  headline:"재능에는 국경이 없습니다.",
  lead:"해외에 가는 것 자체가 목표는 아닙니다. 다양한 문화, 전술, 속도와 역할을 경험하고 스스로 판단하며 배움을 소속팀으로 가져오는 것이 RBA UNITED의 국제 육성 목표입니다.",
  points:[
   ["01","소속팀을 유지하며 도전","프로그램별 개인 참가로 새로운 동료와 환경을 경험합니다. 참가 자격과 소속팀의 필요 절차는 개별 확인합니다."],
   ["02","성장을 위한 실전","승패나 타이틀뿐 아니라 판단, 스페이싱, 기술의 실전 적용을 중시합니다. 대회와 캠프별 학습 목표와 내용을 확인합니다."],
   ["03","국제 네트워크를 기회로","해외 주최자 및 코치와의 관계를 통해 국제 대회, 합동 훈련, 육성 캠프 기회를 모색합니다. 개최와 참가 자리는 확인 후 안내합니다."],
   ["04","경험을 다음 성장으로","출발 전 목표 설정과 귀국 후 성찰을 중시합니다. MY HOME COURT와 RBA ID로 참가 기록을 다음 도전에 연결합니다."],
   ["05","보호자가 판단할 수 있는 투명성","정식 신청 전 자격, 비용, 선발, 인솔, 안전, 보험 및 취소 조건을 확인합니다. 여행 계약과 RBA 서비스, 무료 문의와 정식 신청·결제를 구분합니다."]
  ],
  cta:"해외 육성 및 원정 기회 보기",note:"무료 문의는 예약, 참가 확정 또는 결제가 아닙니다. 조건은 프로그램별로 다릅니다."
 }
} satisfies Record<Locale,{headline:string;lead:string;points:string[][];cta:string;note:string}>;

export function UnitedStrengths({locale,showLink=true}:{locale:Locale;showLink?:boolean}){
 const c=copy[locale];
 return <section className="section-pad homecourt-product-preview" aria-label="RBA UNITED international development">
 <div className="section-head"><div><p className="section-index">WHY RBA UNITED / INTERNATIONAL DEVELOPMENT</p><h2>{c.headline}</h2></div><p>{c.lead}</p></div>
 <div className="homecourt-preview-grid">{c.points.map(([number,title,body])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
 <p style={{marginTop:20}}>{c.note}</p>
 {showLink&&<a className="button button-dark" href={localePath(locale,"international/overseas")}>{c.cta}<ArrowRight size={18} aria-hidden="true"/></a>}
 </section>;
}
