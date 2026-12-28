"use client";

import { useState } from "react";
import { ArrowRight, Users, MapPin, CalendarDays, Globe, GraduationCap, Handshake } from "lucide-react";
import type { Locale } from "./site-frame";
import { regionalHostEnquiryUrl, contactFormUrl } from "./contact-form";

const icons = [Users, MapPin, CalendarDays, Globe, GraduationCap, Handshake];
const copy = {
 ja: {
  title:"開催したい形から選べます", intro:"クラブ・学校・地域団体・指導者の方へ。会場、日程、人数が未定でも、まずは相談できます。",
  modes:[["チーム訪問指導","いつもの練習環境で、チームの課題に合わせた指導。"],["地域合同クリニック","近隣クラブや選手と一緒に開催。"],["集中育成キャンプ","1日または複数日のプログラムを相談。"],["海外クリニック","海外のクラブ・学校からの招聘にも対応を相談。"],["指導者講習","練習設計、判断力育成、指導法をテーマに。"],["継続育成支援","複数回の訪問や年間契約を個別に相談。"]],
  cta:"無料で開催について相談する", chosen:"ご希望の形式（フォームにもご記入ください）", nocharge:"相談・初回見積無料。フォーム送信だけでは契約・予約・決済は成立しません。",
  budget:"主催者向け開催収支シミュレーター", budgetIntro:"想定する参加費・人数・費用を入力して、開催の収支を検討できます。RBAの見積や利益とは別です。入力例は仮の数字で、実際の料金ではありません。",
  fields:["参加人数","1人の参加費（円）","RBA指導・運営費（円）","交通・宿泊費（円）","会場費（円）","保険・決済・その他費用（円）"], labels:["参加費収入","想定総費用","主催者の収支差額","損益分岐人数"], people:"名", unknown:"算定不可", note:"税・返金・追加費用も必要に応じて含めてください。収支や開催の成立は保証しません。",
  next:"開催確定・お支払いについて", terms:["相談段階ではお支払い不要。","見積・日程・会場・役割分担・安全管理・取消条件を書面で確認します。","契約後、原則として全額を一括前金で個別に案内します。既存の企画・契約の支払条件はそれぞれの案内に従います。","交通・宿泊等は適切な提供者との直接契約・直接支払いを原則とし、同じ費用は重複請求しません。"],
 },
 en: {
  title:"Choose the kind of clinic you want to host", intro:"For clubs, schools, local organisations and coaches. You can enquire before fixing a venue, date or player count.",
  modes:[["Team visit","Coaching designed around your team in its normal practice environment."],["Regional clinic","Bring neighbouring clubs and players together."],["Development camp","Discuss a one-day or multi-day programme."],["International clinic","Discuss an invitation from an overseas club or school."],["Coach education","Explore practice design, decision-making and coaching methods."],["Ongoing development","Discuss repeat visits or an annual agreement."]],
  cta:"Start a free hosting enquiry",chosen:"Preferred format (please also enter it in the form)",nocharge:"Enquiries and initial quotes are free. Submission does not create a contract, booking or payment.",
  budget:"Host budget calculator",budgetIntro:"Enter your expected fees, player count and expenses. This estimates the host’s budget, not RBA’s quote or profit. The starting figures are examples only.",
  fields:["Players","Fee per player (JPY)","RBA coaching / operation (JPY)","Travel and lodging (JPY)","Venue (JPY)","Insurance, processing and other costs (JPY)"],labels:["Participant revenue","Estimated total cost","Host budget difference","Break-even attendance"],people:" players",unknown:"Not available",note:"Include applicable taxes, refunds and additional costs. Neither profit nor event confirmation is guaranteed.",
  next:"Confirmation and payment",terms:["No payment is needed for an enquiry.","Scope, date, court, responsibilities, safety and cancellation terms are agreed in writing.","After agreement, the full amount is normally requested as a single advance payment; existing programme or contract terms take precedence.","Travel and accommodation are normally contracted and paid directly with appropriate providers. No duplicate charges."],
 },
 "zh-tw": {
  title:"依需求選擇舉辦方式",intro:"適合球隊、學校、地方團體與教練。場地、日期、人數未定也可以先諮詢。",
  modes:[["球隊到訪指導","在平時訓練的場地，依球隊課題設計指導。"],["地區聯合訓練","邀請鄰近球隊和球員共同參與。"],["集中培育營","洽談單日或多日課程。"],["海外訓練營","歡迎海外球隊、學校洽談邀請。"],["教練研習","探討訓練設計、判斷力與教學方法。"],["持續培育合作","洽談多次到訪或年度合作。"]],
  cta:"免費洽詢舉辦方式",chosen:"希望舉辦方式（請於表單中填寫）",nocharge:"諮詢與初次報價免費。送出表單不代表簽約、預約或付款。",
  budget:"主辦方收支試算",budgetIntro:"輸入預計人數、參加費與支出。此為主辦方試算，非RBA報價或利潤。預設金額僅供示範。",
  fields:["參加人數","每人參加費（日圓）","RBA指導與營運費（日圓）","交通住宿（日圓）","場地（日圓）","保險、付款手續費及其他費用（日圓）"],labels:["參加費收入","預估總成本","主辦方收支差額","損益平衡人數"],people:"人",unknown:"無法計算",note:"請依情況計入稅金、退款及額外費用。無法保證收益或活動成立。",
  next:"確認活動與付款",terms:["諮詢階段不需付款。","活動內容、日期、場地、分工、安全及取消條件以書面確認。","正式合意後原則上個別通知一次性全額預付；既有活動及合約依原付款條件辦理。","交通住宿原則由適當業者直接簽約付款，不重複收費。"],
 },
 "zh-cn": {
  title:"依需求选择举办方式",intro:"适合球队、学校、地方团体与教练。场地、日期、人数未定也可以先咨询。",
  modes:[["球队到访指导","在平时训练的场地，依球队课题设计指导。"],["地区联合训练","邀请邻近球队和球员共同参与。"],["集中训练营","洽谈单日或多日课程。"],["海外训练营","欢迎海外球队、学校洽谈邀请。"],["教练研习","探讨训练设计、判断力与教学方法。"],["持续培育合作","洽谈多次到访或年度合作。"]],
  cta:"免费咨询举办方式",chosen:"希望举办方式（请于表单中填写）",nocharge:"咨询与初次报价免费。提交表单不代表签约、预约或付款。",
  budget:"主办方收支测算",budgetIntro:"输入预计人数、参加费与支出。此为主办方测算，非RBA报价或利润。预设金额仅供示范。",
  fields:["参加人数","每人参加费（日元）","RBA指导与运营费（日元）","交通住宿（日元）","场地（日元）","保险、付款手续费及其他费用（日元）"],labels:["参加费收入","预估总成本","主办方收支差额","盈亏平衡人数"],people:"人",unknown:"无法计算",note:"请依情况计入税金、退款及额外费用。无法保证收益或活动成立。",
  next:"确认活动与付款",terms:["咨询阶段不需付款。","活动内容、日期、场地、分工、安全及取消条件以书面确认。","正式达成一致后原则上个别通知一次性全额预付；既有活动及合同依原付款条件办理。","交通住宿原则由适当服务商直接签约付款，不重复收费。"],
 },
 ko: {
  title:"개최하고 싶은 방식부터 선택하세요",intro:"팀, 학교, 지역 단체, 지도자를 위한 안내입니다. 장소·일정·인원이 미정이어도 상담할 수 있습니다.",
  modes:[["팀 방문 지도","평소 훈련 환경에서 팀의 과제에 맞춰 지도합니다."],["지역 합동 클리닉","인근 클럽과 선수들이 함께 참여합니다."],["집중 육성 캠프","하루 또는 여러 날의 프로그램을 상담합니다."],["해외 클리닉","해외 클럽·학교의 초청을 상담합니다."],["지도자 교육","훈련 설계, 판단력, 지도 방법을 다룹니다."],["지속 육성 협력","정기 방문이나 연간 계약을 개별 상담합니다."]],
  cta:"무료 개최 상담 시작",chosen:"희망 개최 방식 (양식에도 입력해 주세요)",nocharge:"상담과 최초 견적은 무료입니다. 양식 제출만으로 계약·예약·결제가 확정되지 않습니다.",
  budget:"주최자 수지 계산기",budgetIntro:"예상 인원, 참가비와 비용을 입력하세요. 주최자 예산이며 RBA 견적이나 이익이 아닙니다. 초기 숫자는 예시입니다.",
  fields:["참가 인원","1인 참가비(엔)","RBA 지도·운영비(엔)","교통·숙박비(엔)","장소 이용료(엔)","보험·결제·기타 비용(엔)"],labels:["참가비 수입","예상 총비용","주최자 수지 차액","손익분기 인원"],people:"명",unknown:"계산 불가",note:"해당 세금, 환불 및 추가 비용을 포함하세요. 수익이나 개최 확정을 보장하지 않습니다.",
  next:"개최 확정 및 결제",terms:["상담 단계에서 결제할 필요가 없습니다.","내용, 일정, 장소, 역할, 안전 및 취소 조건을 서면으로 확인합니다.","계약 후 원칙적으로 전액을 일시 선금으로 개별 안내하며 기존 프로그램·계약의 결제 조건을 유지합니다.","교통·숙박은 적절한 공급자와 직접 계약·결제하는 것을 원칙으로 하며 중복 청구하지 않습니다."],
 },
} as const;

export function ClinicHostingPlanner({locale}:{locale:Locale}) {
 const c=copy[locale];
 const [values,setValues]=useState<string[]>(["30","3300","33000","20000","5000","10000"]);
 const [selected,setSelected]=useState<number|null>(null);
 const valid=values.every(v=>v.trim()!=="" && Number.isFinite(Number(v)) && Number(v)>=0 && Number(v)<=100000000 && Number.isInteger(Number(v))) && Number(values[0])<=10000;
 const nums=values.map(Number);
 const revenue=nums[0]*nums[1],cost=nums.slice(2).reduce((a,b)=>a+b,0);
 const money=(n:number)=>new Intl.NumberFormat(locale==="zh-tw"?"zh-TW":locale==="zh-cn"?"zh-CN":locale==="ja"?"ja-JP":locale==="ko"?"ko-KR":"en",{style:"currency",currency:"JPY",maximumFractionDigits:0}).format(n);
 const results=[money(revenue),money(cost),money(revenue-cost),nums[1]>0?Math.ceil(cost/nums[1]).toLocaleString()+c.people:c.unknown];
 const url=locale==="ja"?regionalHostEnquiryUrl:contactFormUrl;
 return <section className="section-pad bg-[#f5f4f0] text-[#151719]" aria-labelledby="clinic-planner-title">
  <div className="mx-auto max-w-6xl">
   <h2 id="clinic-planner-title" className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">{c.title}</h2>
   <p className="mt-4 max-w-3xl text-base leading-8 text-neutral-700">{c.intro}</p>
   <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {c.modes.map(([title,desc],i)=>{const Icon=icons[i];return <button type="button" key={title} aria-pressed={selected===i} onClick={()=>setSelected(i)} className={`min-h-36 rounded-xl border-2 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a53d0c] ${selected===i?"border-[#a53d0c] bg-[#fff4ed]":"border-neutral-300 bg-white hover:border-neutral-600"}`}><Icon size={25} className="text-[#a53d0c]" aria-hidden="true"/><span className="mt-3 block text-lg font-black">{title}</span><span className="mt-2 block text-sm leading-6 text-neutral-700">{desc}</span></button>})}
   </div>
   <div className="mt-5 rounded-xl border border-neutral-300 bg-white p-5">
    {selected!==null&&<p className="mb-3 font-bold" aria-live="polite">{c.chosen}: {c.modes[selected][0]}</p>}
    <a className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#a53d0c] px-5 py-3 font-bold text-white" href={url} target="_blank" rel="noopener noreferrer">{c.cta}<ArrowRight size={18} aria-hidden="true"/></a>
    <p className="mt-3 text-sm leading-6 text-neutral-700">{c.nocharge}</p>
   </div>
   <div className="mt-10 rounded-xl border border-neutral-300 bg-white p-5 sm:p-8">
    <h3 className="text-2xl font-black">{c.budget}</h3><p className="mt-3 text-sm leading-7 text-neutral-700">{c.budgetIntro}</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">{c.fields.map((f,i)=><label key={f} className="block min-w-0 text-sm font-bold">{f}<input className="mt-2 block min-h-12 w-full rounded-md border border-neutral-400 bg-white px-3 text-base text-neutral-900" type="number" inputMode="numeric" min={0} max={i===0?10000:100000000} step={1} value={values[i]} onChange={e=>setValues(old=>old.map((v,j)=>i===j?e.target.value:v))}/></label>)}</div>
    <dl aria-live="polite" className="mt-6 grid gap-3 rounded-xl bg-neutral-900 p-5 text-white sm:grid-cols-2">{c.labels.map((l,i)=><div key={l}><dt className="text-sm text-neutral-300">{l}</dt><dd className={`mt-1 break-words text-xl font-black tabular-nums ${i===2&&valid&&revenue<cost?"text-orange-300":""}`}>{valid?results[i]:c.unknown}</dd></div>)}</dl>
    <p className="mt-4 text-sm leading-6 text-neutral-700">{c.note}</p>
   </div>
   <div className="mt-10 max-w-4xl"><h3 className="text-2xl font-black">{c.next}</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-neutral-800">{c.terms.map(t=><li key={t}>{t}</li>)}</ul></div>
  </div>
 </section>;
}
