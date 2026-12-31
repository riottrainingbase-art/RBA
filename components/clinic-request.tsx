import { ClinicHostingPlanner } from "./clinic-hosting-planner";
import { ClinicEntryGuide } from "./clinic-entry-guide";
import { ClinicParentStandard } from "./clinic-day-schedule";
import { DomesticGrowthLinks } from "./domestic-growth";
import { ContactForm } from "./contact-form";
import { ArrowDown, ArrowRight, Building2, CalendarCheck, CheckCircle2, ClipboardCheck, FileText, Mail, MapPin, MessageCircle, MessageSquare, Search, ShieldCheck, TrainFront, Trophy, Users, WalletCards } from "lucide-react";
import { Locale, SiteFrame } from "@/components/site-frame";

const copy={
  en:{
    kicker:"HOST AN RBA CLINIC",title:["From the first message","to clinic day."],intro:"You do not need a finished plan. Tell us the city, players and purpose. RBA will organise the learning design, quote and next actions with you.",heroCta:"Start a free enquiry",heroSub:"No booking or charge is created by sending an enquiry.",
    flowLabel:"HOW IT WORKS",flowTitle:"Five clear steps to the court.",flowIntro:"The organiser and RBA confirm each condition before any booking is final.",steps:[["01","Send an enquiry","Share the city, preferred period, age group, expected player count and what you want the players to learn."],["02","15–30 min consultation","We clarify the development goal, court situation, travel conditions and roles. Online is usually enough."],["03","Programme & quote","RBA proposes the session format, coach structure, schedule and an itemised estimate. The quote is free."],["04","Confirm the event","We confirm the date, venue, payment terms, recruitment method, safety arrangements and cancellation terms in writing."],["05","Recruit & deliver","The organiser recruits locally; RBA prepares and delivers the clinic, then connects players to an appropriate next step."]],
    priceLabel:"HOW MUCH?",priceTitle:"The price follows the actual conditions.",priceLead:"There is currently no single nationwide clinic price. You receive the total before confirming the event—never after the fact.",free:"Enquiry & initial quote",freeValue:"¥0",formula:"Clinic total",plus:"+",items:[["Programme / coaching fee","Session length, number of sessions, coaches and required preparation"],["Travel & accommodation","Actual transport and lodging costs from Sendai, when required"],["Local operating costs","Venue, equipment, insurance and interpretation only when needed"]],priceNote:"The organiser may provide the venue or transport directly. We separate these items so the same cost is not charged twice.",
    readyLabel:"WHAT TO PREPARE",readyTitle:"Five answers are enough to begin.",ready:["City and possible venue","Preferred date or period","Age group and expected players","The development problem to solve","Approximate working budget"],
    rolesLabel:"WHO DOES WHAT",rolesTitle:"Clear roles keep the event simple.",organiser:"Local organiser",organiserItems:["Secure or suggest the court","Recruit players and manage local notices","Provide a responsible adult and emergency contact","Share venue rules and local constraints"],rba:"RBA",rbaItems:["Design the learning programme","Assign and brief coaches","Provide recruitment copy and required information","Deliver the clinic and propose the next development step"],
    contactLabel:"CONTACT",contactTitle:"The official route is the enquiry form.",contactBody:"After submission, RBA reviews the conditions and replies by email. WhatsApp is available for a quick question, but the final scope and quote are confirmed in writing.",formCta:"Open the enquiry form",direct:"Direct contact",whatsapp:"Ask a quick question on WhatsApp"
  },
  ja:{
    kicker:"RBAクリニックを開催する",title:["いつもの体育館に、","RBAを。"],intro:"普段のチーム練習に伺う出張指導から、近隣のチームが集まる合同クリニックまで。選手の年代や課題に合わせて、練習内容を一緒に考えます。体育館や日程、人数が決まっていなくてもご相談ください。",heroCta:"開催について相談する",heroSub:"ご相談と初回のお見積もりは無料です。フォームを送っただけで予約が確定したり、料金が発生したりすることはありません。",
    flowLabel:"開催までの流れ",flowTitle:"お問い合わせから開催までの流れ",flowIntro:"日程や費用、当日の役割を一緒に確認し、書面で合意してから正式に開催を決定します。",steps:[["01","フォームから相談する","成人のご担当者のお名前、メールアドレス、開催希望地域を入力し、同意事項をご確認ください。その他の項目は分かる範囲で構いません。"],["02","15〜30分の事前相談","選手にどんなことを学んでほしいか、普段の練習や体育館の状況をお聞きします。移動や当日の役割分担もご相談します。通常はオンラインでお話しできます。"],["03","内容と見積もりをご案内","ご希望に合わせて練習内容や担当コーチ、当日の流れをご提案し、費用の内訳をお伝えします。"],["04","日程・会場を正式に決定","日程、会場、支払い方法、募集方法、安全管理、キャンセル条件を書面で確認します。"],["05","参加者を募集して開催","地域での参加者募集は主催者が、プログラムの準備と当日の指導はRBAが担当します。開催後は、次の育成機会についてもご案内します。"]],
    priceLabel:"開催費用について",priceTitle:"開催条件に合わせて、事前に費用をご案内します。",priceLead:"地域や指導時間、人数によって費用は異なります。正式に開催を決める前に、総額と内訳をお見積もりします。内容にご納得いただいてから準備を進めます。",free:"開催相談・初回お見積もり",freeValue:"無料",formula:"開催費用",plus:"＋",items:[["企画・指導料","指導時間や回数、担当コーチの人数、事前準備に応じた費用"],["交通・宿泊実費","仙台からの交通費と、宿泊が必要な場合の実費"],["現地運営費","会場費、備品、保険、通訳など、開催に必要な費用"]],priceNote:"会場や移動手段を主催者側で用意できる場合は、その分を重ねて請求しません。見積書で項目を分けて確認できます。",
    readyLabel:"最初に必要な情報",readyTitle:"分かる範囲で、教えてください。",ready:["開催したい地域・会場候補","希望日または開催時期","対象年代・予定人数","選手に身につけてほしいこと","ご予算の目安"],
    rolesLabel:"役割分担",rolesTitle:"主催者とRBAの役割を、事前に明確にします。",organiser:"地域の主催者",organiserItems:["体育館の手配や候補のご紹介","地域での募集・参加者連絡","当日の責任者と緊急連絡先の確認","会場ルールや地域事情の共有"],rba:"RBA",rbaItems:["選手に合わせた練習内容の準備","担当コーチの調整とご案内","募集に使う案内文や必要な情報のご提供","当日の指導と次の育成機会の提案"],
    contactLabel:"連絡方法",contactTitle:"まずは、開催のご希望をお聞かせください。",contactBody:"フォームを確認した後、RBAからメールでご連絡します。簡単なご質問はWhatsAppでもお受けします。開催内容や費用は、正式に決める前に書面で確認します。",formCta:"開催相談フォームを開く",direct:"直接連絡",whatsapp:"WhatsAppで簡単に質問する"
  },
  "zh-tw":{
    kicker:"舉辦RBA訓練營",title:["從第一次聯絡，","到活動當天。"],intro:"即使企劃尚未完成也沒關係。告訴我們城市、對象與目的，RBA會與您整理培育內容、報價和準備順序。",heroCta:"開始免費諮詢",heroSub:"提交諮詢不代表預約成立，也不會產生費用。",
    flowLabel:"舉辦流程",flowTitle:"五個步驟，清楚走到球場。",flowIntro:"所有條件均以書面確認後，才正式確定舉辦。",steps:[["01","提交舉辦需求","提供城市、希望期間、年齡層、預計人數和學習目標。"],["02","15–30分鐘諮詢","確認培育目標、場地、交通條件，以及雙方分工。通常可線上完成。"],["03","方案與報價","RBA提出課程、教練配置、時程及分項估價。諮詢與初次報價免費。"],["04","正式確認活動","以書面確認日期、場地、付款、招募、安全安排與取消條件。"],["05","招募並舉辦","主辦單位負責當地招募，RBA負責準備與指導，活動後再連結下一階段培育。"]],
    priceLabel:"費用",priceTitle:"依實際舉辦條件計算。",priceLead:"目前沒有全日本統一價格。正式確認前會先提供總額與明細。",free:"諮詢與初次報價",freeValue:"¥0",formula:"活動總費用",plus:"＋",items:[["企劃與教練費","依時數、場次、教練人數與準備內容計算"],["交通與住宿實費","從仙台出發的交通及必要住宿"],["當地營運費","僅計入所需的場地、器材、保險或口譯"]],priceNote:"若主辦單位直接提供場地或交通，相關費用不會重複計算。",
    readyLabel:"開始前需要",readyTitle:"先提供五項資訊即可。",ready:["城市與場地候選","希望日期或期間","年齡層與預計人數","希望改善的培育課題","大致預算範圍"],rolesLabel:"雙方分工",rolesTitle:"先說清楚由誰負責。",organiser:"當地主辦單位",organiserItems:["安排或提議場地","當地招募與參加者聯絡","設定負責人與緊急聯絡","提供場地規則及當地條件"],rba:"RBA",rbaItems:["設計培育課程","安排並簡報教練","提供招募文案與必要資訊","現場指導並提出下一階段建議"],contactLabel:"聯絡方式",contactTitle:"正式窗口為舉辦諮詢表單。",contactBody:"送出後，RBA將審核條件並以電郵回覆。簡單問題可使用WhatsApp，但內容與報價會以書面確認。",formCta:"開啟舉辦諮詢表單",direct:"直接聯絡",whatsapp:"透過WhatsApp快速提問"
  },
  "zh-cn":{
    kicker:"举办RBA训练营",title:["从第一次联系，","到活动当天。"],intro:"即使企划尚未完成也没关系。告诉我们城市、对象与目的，RBA会与您整理培育内容、报价和准备顺序。",heroCta:"开始免费咨询",heroSub:"提交咨询不代表预约成立，也不会产生费用。",
    flowLabel:"举办流程",flowTitle:"五个步骤，清晰走到球场。",flowIntro:"所有条件均以书面确认后，才正式确定举办。",steps:[["01","提交举办需求","提供城市、希望期间、年龄层、预计人数和学习目标。"],["02","15–30分钟咨询","确认培育目标、场地、交通条件，以及双方分工。通常可线上完成。"],["03","方案与报价","RBA提出课程、教练配置、日程及分项估价。咨询与初次报价免费。"],["04","正式确认活动","以书面确认日期、场地、付款、招募、安全安排与取消条件。"],["05","招募并举办","主办单位负责当地招募，RBA负责准备与指导，活动后再连接下一阶段培育。"]],
    priceLabel:"费用",priceTitle:"依实际举办条件计算。",priceLead:"目前没有全日本统一价格。正式确认前会先提供总额与明细。",free:"咨询与初次报价",freeValue:"¥0",formula:"活动总费用",plus:"＋",items:[["企划与教练费","依时长、场次、教练人数与准备内容计算"],["交通与住宿实费","从仙台出发的交通及必要住宿"],["当地运营费","仅计入所需的场地、器材、保险或口译"]],priceNote:"若主办单位直接提供场地或交通，相关费用不会重复计算。",
    readyLabel:"开始前需要",readyTitle:"先提供五项信息即可。",ready:["城市与场地候选","希望日期或期间","年龄层与预计人数","希望改善的培育课题","大致预算范围"],rolesLabel:"双方分工",rolesTitle:"先说清楚由谁负责。",organiser:"当地主办单位",organiserItems:["安排或提议场地","当地招募与参加者联系","设定负责人与紧急联系","提供场地规则及当地条件"],rba:"RBA",rbaItems:["设计培育课程","安排教练并向其简报","提供招募文案与必要信息","现场指导并提出下一阶段建议"],contactLabel:"联系方式",contactTitle:"正式窗口为举办咨询表单。",contactBody:"提交后，RBA将审核条件并以电子邮件回复。简单问题可使用WhatsApp，但内容与报价会以书面确认。",formCta:"打开举办咨询表单",direct:"直接联系",whatsapp:"通过WhatsApp快速提问"
  },
  ko:{
    kicker:"RBA 클리닉 개최",title:["첫 문의부터","클리닉 당일까지."],intro:"완성된 기획이 없어도 괜찮습니다. 지역, 대상과 목적을 알려 주시면 RBA가 성장 프로그램, 견적과 준비 순서를 함께 정리합니다.",heroCta:"무료 개최 상담 시작",heroSub:"문의만으로 예약이 확정되거나 비용이 발생하지 않습니다.",
    flowLabel:"개최 절차",flowTitle:"코트까지 이어지는 다섯 단계.",flowIntro:"모든 조건을 서면으로 확인한 뒤 개최가 확정됩니다.",steps:[["01","개최 문의 보내기","지역, 희망 시기, 연령, 예상 인원과 학습 목표를 알려 주세요."],["02","15–30분 사전 상담","육성 목표, 코트, 이동 조건과 역할을 확인합니다. 보통 온라인으로 가능합니다."],["03","프로그램과 견적","훈련 내용, 코치 구성, 일정과 항목별 견적을 제안합니다. 상담과 최초 견적은 무료입니다."],["04","일정·장소 확정","일정, 장소, 결제 조건, 모집, 안전 관리와 취소 조건을 서면으로 확인합니다."],["05","모집 및 개최","지역 모집은 주최자가, 프로그램 준비와 현장 지도는 RBA가 담당합니다. 이후 성장 단계도 안내합니다."]],
    priceLabel:"비용",priceTitle:"실제 개최 조건에 따라 산정합니다.",priceLead:"현재 전국 공통 고정 가격은 없습니다. 개최 확정 전에 총액과 세부 내역을 안내합니다.",free:"상담·최초 견적",freeValue:"¥0",formula:"개최 총비용",plus:"＋",items:[["기획·지도비","시간, 횟수, 코치 수와 사전 준비에 따라 산정"],["교통·숙박 실비","센다이 출발 교통비와 필요한 경우 숙박비"],["현지 운영비","필요한 장소, 장비, 보험과 통역 비용만 반영"]],priceNote:"주최자가 장소나 이동 수단을 직접 준비하면 해당 비용은 중복 청구하지 않습니다.",
    readyLabel:"준비할 정보",readyTitle:"다섯 가지만 알려 주세요.",ready:["개최 지역과 장소 후보","희망 날짜 또는 기간","대상 연령과 예상 인원","해결하려는 성장 과제","대략적인 예산"],rolesLabel:"역할 분담",rolesTitle:"누가 무엇을 하는지 먼저 정합니다.",organiser:"지역 주최자",organiserItems:["체육관 확보 또는 후보 제안","지역 모집과 참가자 안내","책임자와 긴급 연락처 지정","장소 규칙과 지역 조건 공유"],rba:"RBA",rbaItems:["육성 프로그램 설계","담당 코치 배정 및 브리핑","모집 문구와 필수 정보 제공","현장 지도와 다음 성장 단계 제안"],contactLabel:"연락 방법",contactTitle:"공식 창구는 개최 문의 양식입니다.",contactBody:"제출 후 RBA가 조건을 확인하고 이메일로 회신합니다. 간단한 질문은 WhatsApp도 가능하지만 내용과 견적은 서면으로 확정합니다.",formCta:"개최 문의 양식 열기",direct:"직접 연락",whatsapp:"WhatsApp으로 간단히 문의"
  }
} as const;

const stepIcons=[MessageSquare,Search,FileText,CalendarCheck,Trophy];
const costIcons=[ClipboardCheck,TrainFront,Building2];

export function ClinicRequest({locale}:{locale:Locale}){
  const c=copy[locale];
  const subject=locale==="ja"?"RBAクリニック開催相談":locale==="zh-tw"?"RBA訓練營舉辦諮詢":locale==="zh-cn"?"RBA训练营举办咨询":locale==="ko"?"RBA 클리닉 개최 상담":"RBA Clinic Hosting Enquiry";
  const system=({
    en:[["01","BRIEF","City · players · purpose"],["02","DESIGN","Programme · roles · quote"],["03","DELIVER","Recruit · prepare · clinic"]],
    ja:[["01","相談","地域・対象・育成目的"],["02","設計","内容・役割・見積り"],["03","開催","募集・準備・クリニック"]],
    "zh-tw":[["01","諮詢","地區・對象・培育目的"],["02","設計","內容・角色・報價"],["03","執行","招募・準備・訓練營"]],
    "zh-cn":[["01","咨询","地区·对象·培育目的"],["02","设计","内容·角色·报价"],["03","执行","招募·准备·训练营"]],
    ko:[["01","상담","지역・대상・성장 목표"],["02","설계","내용・역할・견적"],["03","개최","모집・준비・클리닉"]],
  } as const)[locale];
  return <div lang={locale==="zh-tw"?"zh-Hant-TW":locale==="zh-cn"?"zh-Hans":locale}><SiteFrame locale={locale} languagePage="clinic-request">
    <section className="request-hero request-hero-visual section-pad"><div><p className="section-index">{c.kicker}</p><h1>{c.title[0]}<br/>{c.title[1]}</h1><p>{c.intro}</p><a className="button button-orange" href={locale==="ja"?"https://form.jotform.com/262648437888073":"#request-form"} target={locale==="ja"?"_blank":undefined} rel={locale==="ja"?"noopener noreferrer":undefined}>{locale==="ja"?"無料で開催相談する":c.heroCta}<ArrowRight size={17}/></a><small><ShieldCheck size={16}/>{c.heroSub}</small></div><div className="request-hero-system" aria-label={c.flowTitle}><p>RBA / CLINIC DELIVERY SYSTEM</p>{system.map(([number,title,detail])=><div key={number}><span>{number}</span><strong>{title}</strong><small>{detail}</small></div>)}<b>FROM SENDAI<br/>TO YOUR COURT.</b></div></section>
    <ClinicHostingPlanner locale={locale}/>
    {locale==="ja" && <ClinicEntryGuide/>}
    <section className="hosting-flow section-pad"><div className="section-head"><div><p className="section-index">{c.flowLabel}</p><h2>{c.flowTitle}</h2></div><p>{c.flowIntro}</p></div><ol>{c.steps.map(([n,title,body],i)=>{const Icon=stepIcons[i];return <li key={n}><div className="flow-icon"><Icon aria-hidden="true"/><span>{n}</span></div><h3>{title}</h3><p>{body}</p>{i<c.steps.length-1&&<ArrowRight className="flow-arrow" aria-hidden="true"/>}</li>})}</ol></section>
    {locale==="ja"&&<nav aria-label="開催前に確認できること" className="flex flex-wrap justify-center gap-x-6 gap-y-3 bg-white px-5 py-5 text-base font-bold text-neutral-900"><a className="underline underline-offset-4" href="#clinic-costs">交通費を含む開催費用</a><a className="underline underline-offset-4" href="#clinic-roles">主催者とRBAの役割</a></nav>}
    {locale==="ja"&&<ClinicParentStandard/>}
    <section id="clinic-costs" className="hosting-price section-pad"><div className="hosting-price-head"><p className="section-index inverse">{c.priceLabel}</p><h2>{c.priceTitle}</h2><p>{c.priceLead}</p><div className="free-estimate"><span>{c.free}</span><strong>{c.freeValue}</strong></div></div><div className="price-formula" aria-label={c.formula}><div className="price-total"><WalletCards/><span>{c.formula}</span></div>{c.items.map(([title,body],i)=>{const Icon=costIcons[i];return <div className="price-item" key={title}><span className="price-plus">{i===0?"=":c.plus}</span><Icon/><div><strong>{title}</strong><p>{body}</p></div></div>})}<p className="price-note">{c.priceNote}</p></div></section>
    <section className="hosting-ready section-pad"><div><p className="section-index">{c.readyLabel}</p><h2>{c.readyTitle}</h2></div><ul>{c.ready.map((item,i)=><li key={item}><span>{String(i+1).padStart(2,"0")}</span><strong>{item}</strong><CheckCircle2 aria-hidden="true"/></li>)}</ul></section>
    <section id="clinic-roles" className="hosting-roles section-pad"><div className="section-head"><div><p className="section-index inverse">{c.rolesLabel}</p><h2>{c.rolesTitle}</h2></div></div><div className="role-grid"><article><MapPin aria-hidden="true"/><h3>{c.organiser}</h3><ul>{c.organiserItems.map(x=><li key={x}>{x}</li>)}</ul></article><article><Users aria-hidden="true"/><h3>{c.rba}</h3><ul>{c.rbaItems.map(x=><li key={x}>{x}</li>)}</ul></article></div></section>
    <section className="hosting-contact section-pad"><div><p className="section-index">{c.contactLabel}</p><h2>{c.contactTitle}</h2><p>{c.contactBody}</p></div><a className="button button-orange" href={locale==="ja"?"https://form.jotform.com/262648437888073":"#request-form"} target={locale==="ja"?"_blank":undefined} rel={locale==="ja"?"noopener noreferrer":undefined}>{c.formCta}<ArrowRight size={17}/></a></section>
    {locale === "ja" && (
      <section className="section-pad bg-[#f5f4f0] text-[#0B1F3A]">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-black tracking-[.16em] text-neutral-600">RBA NATIONAL CLINIC NETWORK</p>
          <h2 className="mt-3 text-[clamp(29px,4vw,45px)] font-black leading-tight tracking-[-.05em]">
            1回で終わらせず、<br />地域に学びを残す。
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-neutral-700">
            地域の指導者やクラブの皆さまと相談しながら、チームへの訪問、合同クリニック、複数回の継続指導をご提案します。
            その日に学んだことを普段の練習で試し、希望があれば次の訪問で変化を一緒に振り返ります。継続開催は希望される場合のみ、改めてご相談します。
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {[
              ["TEAM VISIT", "今いるチームの体育館へ訪問"],
              ["REGIONAL CLINIC", "地域の複数チームで合同開催"],
              ["DEVELOPMENT SERIES", "3〜6か月で3回の継続を相談"],
            ].map(([name,detail])=>(
              <div className="border border-neutral-300 bg-white p-5" key={name}>
                <p className="text-[11px] font-black tracking-[.13em]">{name}</p>
                <p className="mt-2 text-sm font-medium text-neutral-700">{detail}</p>
              </div>
            ))}
          </div>
          <a href="/ja/national-clinic-tour" className="mt-6 inline-flex items-center gap-2 text-sm font-black underline underline-offset-4">
            全国クリニックの開催モデルを見る <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    )}
    {locale === "ja" && <DomesticGrowthLinks/>}
    <ContactForm locale={locale} formPurpose={locale==="ja" ? "clinic-host" : "general"}/>
    {locale==="ja"&&<div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e5e5e5] bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,.12)] backdrop-blur md:hidden"><a href="https://form.jotform.com/262648437888073" target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#a53d0c] px-4 font-black text-white">無料で開催相談する <ArrowRight size={18}/></a><p className="mt-1 text-center text-[10px] text-neutral-600">日程が未定でも大丈夫です。ご相談は無料です。</p></div>}
    {locale==="ja"&&<div className="h-24 md:hidden" aria-hidden="true"/>}
    <section className="request-fallback section-pad"><p className="section-index">{c.direct}</p><div><a href={"mailto:riot.training.base@gmail.com?subject="+encodeURIComponent(subject)}><Mail size={19}/>riot.training.base@gmail.com</a><a href="https://wa.me/818032483703" target="_blank" rel="noreferrer"><MessageCircle size={19}/>{c.whatsapp}</a></div></section>
  </SiteFrame></div>;
}
