import { unitedEvents, type UnitedEvent } from "@/lib/united-2027";
import { UnitedHero, UnitedPhilosophy, UnitedHowItPlays, UnitedValueProps, UnitedCalendar, UnitedSeasonProof, UnitedCtaBand, UnitedStats, UnitedPaymentPolicy, UnitedSponsors, UnitedContactBand } from "./united-hub-sections";
import { UnitedHeroI18n, UnitedPhilosophyI18n, UnitedHowItPlaysI18n, UnitedValuePropsI18n, UnitedCalendarI18n, UnitedSeasonProofI18n, UnitedCtaBandI18n, UnitedStatsI18n, UnitedPaymentPolicyI18n, UnitedSponsorsI18n, UnitedContactBandI18n } from "./united-hub-sections-i18n";
import { entryPath, entryRoute } from "@/lib/united-entry";
import { localePath, type Locale } from "./site-frame";
const yen=(n:number)=>n.toLocaleString("ja-JP")+"円";
export function United2027Hub({locale}:{locale:Locale}){
 if(locale!=="ja")return <United2027HubOverseas locale={locale}/>;
 // Cancelled programmes stay in the data record (and on the results pages) but are
 // not listed as schedule cards: parents should only see events they can still join.
 const events=unitedEvents.filter(e=>e.kind!=="中止"&&e.stage!=="中止");
 return <section id="united-2027" aria-labelledby="united-2027-title" className="bg-[#F6F5F1] px-5 py-10 text-[#111211] sm:px-8 sm:py-16">
  <div className="mx-auto max-w-6xl">
   <UnitedHero/>
   <p className="mt-5 border-l-4 border-[#E76D30] bg-white p-4 text-sm leading-7"><strong>2026年12月15日現在の計画。</strong> 時刻・組合せは仮案であり、開催・選出・参加枠の確約ではありません。現地時刻で表示。最新の正式案内を優先します。無料希望登録には支払いは不要です。</p>
   <article className="mt-6 rounded-xl bg-[#111211] p-5 text-white sm:p-6">
    <p className="text-xs font-bold tracking-widest text-[#B39A62]">RBA STORIES / CHEMNITZ</p>
    <h3 className="mt-2 text-xl font-black sm:text-2xl">ケムニッツから日本へ。そして日本から、ケムニッツへ。</h3>
    <p className="mt-2 text-sm leading-7">2026年10月、ドイツ・ケムニッツのユース選手たちが来日した。橋渡しをしたのは、ケムニッツ出身のLoiblコーチ。2027年6月、今度はRBA UNITEDがケムニッツへ向かう。その物語と、第5回Noah-Berge-Cupの大会概要をまとめました。</p>
    <a href="/ja/stories/chemnitz" className="mt-4 inline-block rounded bg-[#E76D30] px-4 py-3 font-bold text-white">ケムニッツの物語を読む →</a>
   </article>
   <UnitedPhilosophy/>
   <UnitedHowItPlays/>
   <UnitedValueProps/>
   <UnitedCalendar/>
   <UnitedSeasonProof/>
   <section id="united-tournaments" className="mt-10 scroll-mt-24">
    <h3 className="text-2xl font-black">2027年 大会・交流スケジュール</h3>
    <div className="mt-4 grid gap-4 md:grid-cols-2">
     {events.map(e=>{const route=entryRoute(e);return <article id={"united-"+e.id} key={e.id} className="flex flex-col rounded-xl border border-black/15 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xl font-black text-[#E76D30]">{e.date}</span><span className="rounded bg-[#F6F5F1] px-3 py-1 text-xs font-bold">{e.stage} · {e.kind}</span></div>
      <h4 className="mt-3 text-xl font-black">{e.title}</h4><p className="mt-2 text-sm">{e.place}｜{e.category}</p>
      <details className="mt-4 rounded border border-black/15 p-3"><summary className="cursor-pointer font-bold">試合・活動の仮日程</summary><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-7">{e.plan.map(s=><li key={s}>{s}</li>)}</ul></details>
      {e.estimate&&<dl className="mt-4 grid grid-cols-3 gap-2 rounded bg-[#F6F5F1] p-3"><div className="col-span-3 text-xs font-bold">{e.estimate.label}</div>{[["総額",e.estimate.total],["前金",e.estimate.advance],["残金",e.estimate.balance]].map(([label,n])=><div key={label}><dt className="text-xs">{label}</dt><dd className="font-bold tabular-nums">{yen(Number(n))}</dd></div>)}</dl>}
      <p className="mt-4 flex-1 text-sm leading-7">{e.fee}</p>
      {route.kind!=="closed"?<a href={route.kind==="full"||route.kind==="interest"?route.href!:entryPath(e.id)} className="mt-4 flex min-h-[48px] items-center justify-center rounded bg-[#E76D30] px-4 py-3 text-center font-bold text-white">{route.label} →</a>:<p className="mt-4 font-bold">受付・決済なし</p>}
     </article>})}
    </div>
   </section>
   <UnitedCtaBand/>
   <UnitedStats/>
   <section id="united-players" className="mt-10 scroll-mt-24 rounded-xl bg-white p-5 sm:p-8">
     <h3 className="text-2xl font-black">選手紹介・選手登録</h3><p className="mt-3 leading-7">正式に参加が確定し、本人・保護者の公開同意が確認できた選手のみ紹介します。現段階では公開可能な選手名簿を確認していません。参加意向を出した選手を、確定ロスターとして扱いません。</p>
     <div className="mt-5 grid gap-4 sm:grid-cols-2"><article className="rounded border border-black/15 p-4"><h4 className="font-bold">大会・交流への参加</h4><p className="mt-2 text-sm leading-7">まず希望大会を選び、参加費の確認・公式申込・決済へ。RBA UNITED専用の会員登録や有料会員への加入は不要です。すでに大会へ申し込んだ方は再申込不要です。正式な参加確認の際に必要情報を非公開で確認します。</p><a href="#united-tournaments" className="mt-3 inline-block font-bold text-[#E76D30] underline">希望大会を選ぶ</a></article><article className="rounded border border-black/15 p-4"><h4 className="font-bold">MY HOME COURT</h4><p className="mt-2 text-sm leading-7">大会が未定の方も、MY HOME COURTの無料RBA IDで活動情報や育成記録を確認できます。既存会員はログインするだけで、再登録は不要です。ID登録は大会申込とは別で、参加の必須条件ではありません。</p><a href="/ja/my-homecourt" className="mt-3 inline-block font-bold text-[#E76D30] underline">無料RBA ID登録・ログイン</a></article></div>
   </section>
   <section id="united-fees" className="mt-10 scroll-mt-24 rounded-xl bg-[#111211] p-5 text-white sm:p-8">
    <h3 className="text-2xl font-black">正式参加までの流れ</h3><ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[
      ["大会を選ぶ","日程・年齢・参加条件を確認する"],["参加希望・正式申込","無料希望登録、または受付中の公式申込へ"],["参加条件の確認","参加条件の確認が必要な場合は総額・内訳・取消条件・期限を書面案内"],["同意・前金","条件承認後に本人専用の支払案内。既払は再決済不要"],["残金・完済照合","残金・入金を確認し、正式参加条件を満たす"],["参加確定・選手紹介","参加確定通知、集合案内。公開同意者のみ紹介"]].map(([title,body],i)=><li key={title} className="rounded border border-white/30 p-4"><span className="text-sm font-bold">{i+1}. {title}</span><p className="mt-2 text-sm leading-7">{body}</p></li>)}</ol>
    <p className="mt-5 text-sm leading-7">前金は参加費総額へ充当します。前金のみで出場確定にはなりません。料金・返金条件は各大会ごとに異なります。志津川など既存の全額事前決済は変更しません。海外渡航費・宿泊などの契約は別途確認し、確定前に返金不可の予約をしないでください。</p>
    <a href="/ja/policies" className="mt-4 inline-block font-bold text-white underline">安全・参加・取消方針</a>
   </section>
   <UnitedSponsors/>
   <UnitedPaymentPolicy/>
   <UnitedContactBand/>
  </div>
 </section>;
}

type OverseasLocale=Exclude<Locale,"ja">;
const dateTags:Record<OverseasLocale,string>={en:"en-GB","zh-tw":"zh-Hant-TW","zh-cn":"zh-Hans-CN",ko:"ko-KR"};
function formatDateRange(start:string,end:string,tag:string){
 const s=new Date(start+"T00:00:00Z"),e=new Date(end+"T00:00:00Z");
 const full=new Intl.DateTimeFormat(tag,{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"});
 if(start===end)return full.format(s);
 const tail=new Intl.DateTimeFormat(tag,{month:"short",day:"numeric",timeZone:"UTC"});
 return full.format(s)+" – "+(s.getUTCFullYear()===e.getUTCFullYear()?tail.format(e):full.format(e));
}
const stageLabels:Record<string,Record<OverseasLocale,string>>={
 "無料意向":{en:"Free expression of interest","zh-tw":"免費參加意願登記","zh-cn":"免费参加意愿登记",ko:"무료 참가 희망 등록"},
 "公式受付確認":{en:"Official registration being confirmed","zh-tw":"正式報名確認中","zh-cn":"正式报名确认中",ko:"공식 접수 확인 중"},
 "見積調整":{en:"In preparation","zh-tw":"籌備中","zh-cn":"筹备中",ko:"준비 중"},
 "構想":{en:"In planning","zh-tw":"規劃中","zh-cn":"规划中",ko:"계획 중"},
 "中止":{en:"Cancelled","zh-tw":"已取消","zh-cn":"已取消",ko:"취소"},
};
const placeRules:readonly (readonly [string,Record<OverseasLocale,string>])[]=[
 ["Volterra",{en:"Volterra, Italy","zh-tw":"義大利Volterra","zh-cn":"意大利Volterra",ko:"이탈리아 볼테라"}],
 ["神戸",{en:"Kobe & Hanshin, Kansai, Japan","zh-tw":"日本神戶・阪神／關西","zh-cn":"日本神户·阪神／关西",ko:"일본 고베·한신 / 간사이"}],
 ["仁川",{en:"Incheon, South Korea","zh-tw":"韓國仁川","zh-cn":"韩国仁川",ko:"한국 인천"}],
 ["南三陸",{en:"Minamisanriku, Miyagi, Japan","zh-tw":"日本宮城・南三陸","zh-cn":"日本宫城·南三陆",ko:"일본 미야기 미나미산리쿠"}],
 ["柴田町",{en:"Shibata Town General Gymnasium, Miyagi, Japan","zh-tw":"日本宮城・柴田町綜合體育館","zh-cn":"日本宫城·柴田町综合体育馆",ko:"일본 미야기 시바타초 종합체육관"}],
 ["福岡",{en:"Fukuoka area, Japan","zh-tw":"日本福岡市周邊","zh-cn":"日本福冈市周边",ko:"일본 후쿠오카시 주변"}],
 ["海口",{en:"Haikou, Hainan, China","zh-tw":"中國海南省海口","zh-cn":"中国海南省海口",ko:"중국 하이난성 하이커우"}],
 ["オーストリア",{en:"Austria, Spain, Portugal & other European countries","zh-tw":"奧地利、西班牙、葡萄牙等歐洲各國","zh-cn":"奥地利、西班牙、葡萄牙等欧洲各国",ko:"오스트리아·스페인·포르투갈 등 유럽 각국"}],
 ["マレーシア",{en:"Malaysia, Taiwan, Guam, Australia & more","zh-tw":"馬來西亞、台灣、關島、澳洲等地","zh-cn":"马来西亚、台湾、关岛、澳洲等地",ko:"말레이시아·대만·괌·호주 등"}],
 ["沖縄",{en:"Okinawa, Japan","zh-tw":"日本沖繩","zh-cn":"日本冲绳",ko:"일본 오키나와"}],
 ["オハイオ",{en:"Ohio, USA","zh-tw":"美國俄亥俄州","zh-cn":"美国俄亥俄州",ko:"미국 오하이오"}],
 ["関東",{en:"Kanto region, Japan (venue & eligibility being arranged)","zh-tw":"日本關東（場地・對象協調中）","zh-cn":"日本关东（场地·对象协调中）",ko:"일본 간토 (회장·대상 조정 중)"}],
 ["神崎",{en:"Kozaki, Chiba, Japan","zh-tw":"日本千葉・神崎町","zh-cn":"日本千叶·神崎町",ko:"일본 지바 고자키"}],
 ["ケムニッツ",{en:"Chemnitz, Germany","zh-tw":"德國開姆尼茨","zh-cn":"德国开姆尼茨",ko:"독일 켐니츠"}],
 ["イタリア",{en:"Italy","zh-tw":"義大利","zh-cn":"意大利",ko:"이탈리아"}],
];
function placeFor(place:string,locale:OverseasLocale){
 for(const [key,map] of placeRules)if(place.includes(key))return map[locale];
 return place;
}
// Some event titles in the shared data are Japanese-only; give overseas readers a
// localised title for those, keyed by event id. Latin-script titles pass through.
const titleRules:Record<string,Record<OverseasLocale,string>>={
 "incheon":{en:"Incheon IYIBS (South Korea)","zh-tw":"韓國仁川 IYIBS","zh-cn":"韩国仁川 IYIBS",ko:"한국 인천 IYIBS"},
 "shizugawa":{en:"Shizugawa Development Camp","zh-tw":"志津川育成合宿","zh-cn":"志津川育成合宿",ko:"시즈가와 육성 합숙"},
 "shenzhen":{en:"KANTO × Shenzhen Exchange","zh-tw":"KANTO × 深圳交流","zh-cn":"KANTO × 深圳交流",ko:"KANTO × 선전 교류"},
 "chemnitz":{en:"Noah-Berge-Cup (Chemnitz)","zh-tw":"Noah-Berge-Cup（開姆尼茨）","zh-cn":"Noah-Berge-Cup（开姆尼茨）",ko:"Noah-Berge-Cup (켐니츠)"},
 "okinawa-summer":{en:"Okinawa Summer International Camp","zh-tw":"沖繩夏季國際營","zh-cn":"冲绳夏季国际营",ko:"오키나와 여름 국제 캠프"},
 "europe-watch":{en:"European tournament candidates","zh-tw":"歐洲賽事候補","zh-cn":"欧洲赛事候选",ko:"유럽 대회 후보"},
 "asia-watch":{en:"Asia / Guam exchange candidates","zh-tw":"亞洲・關島等交流候補","zh-cn":"亚洲·关岛等交流候选",ko:"아시아·괌 등 교류 후보"},
};
function titleFor(e:UnitedEvent,locale:OverseasLocale){
 return titleRules[e.id]?.[locale]??e.title;
}
const overseasCopy={
 en:{
  headline:"Your next challenge, with your current team.",
  intro:"A development and international-exchange team that players join individually, event by event. We value learning and playing time for every player, and choose the next event together with parents and guardians.",
  navEvents:"Tournaments & schedule",navPlayers:"Players & registration",navSteps:"How to join",
  snapshotLead:"Planning snapshot as of 15 December 2026.",
  snapshot:"Times and match-ups are provisional. This page does not guarantee that an event will be held, that a player will be selected, or that a place is secured. Times are shown in local time, and the latest official information takes precedence. No payment is required for the free expression of interest.",
  tournamentsTitle:"2027 tournaments & exchange schedule",
  officialDetails:"Official details (Japanese)",
  playersTitle:"Player introductions & registration",
  playersIntro:"We introduce only players whose participation has been formally confirmed and whose public consent — from the player and a parent or guardian — has been confirmed. No public roster is available at this stage, and players who have expressed interest are not treated as a confirmed roster.",
  joinTitle:"Joining a tournament or exchange",
  joinBody:"Choose the event you would like to join, then confirm the fee and complete the official application and payment. No UNITED-specific membership registration or paid membership is required. If you have already applied for an event, there is no need to apply again. Required information is confirmed privately at the formal confirmation stage.",
  joinLink:"Choose an event",
  homeCourtTitle:"MY HOME COURT",
  homeCourtBody:"Even if you have not chosen an event yet, a free MY HOME COURT RBA ID lets you follow activity updates and development records. Existing members can simply log in — no re-registration is needed. An ID is separate from event applications and is not required to participate.",
  homeCourtLink:"Free RBA ID registration & login",
  storyTitle:"From Chemnitz to Japan — and back again.",
  storyBody:"In October 2026, youth players from Chemnitz came to Japan, bridged by coach Torsten Loibl. In June 2027, UNITED travels the other way. Read the story and the 5th Noah-Berge-Cup facts.",
  storyLink:"Read the Chemnitz story",
  storyHref:"/stories/chemnitz",
  stepsTitle:"How participation works",
  steps:[
   ["Choose an event","Check the dates, age group and participation conditions."],
   ["Express interest / apply officially","Use the free expression of interest, or the official application where registration is open."],
   ["Confirm the conditions","Where conditions need to be confirmed, the total, breakdown, cancellation terms and deadlines are provided in writing."],
   ["Consent & payment","After you approve the conditions, you receive individual payment instructions. If you have already paid, you will not be charged again."],
   ["Payment confirmation","We verify the payment and confirm that the formal participation conditions are met."],
   ["Participation confirmed","You receive a confirmation notice and meeting details. Players are introduced publicly only with consent."],
  ],
  paymentNote:"Fees and payment terms are confirmed in writing for each programme. Programmes in which RBA hosts overseas teams or runs international exchange are paid in full, in advance, as a single payment. Do not make non-refundable travel or accommodation bookings before your participation is confirmed.",
  policies:"Safety, participation & cancellation policies",
 },
 "zh-tw":{
  headline:"留在現在的球隊，迎接下一個挑戰。",
  intro:"可依每場賽事以個人身分參加的培育・國際交流團隊。我們重視每位球員的學習與上場機會，並與家長一起挑選下一場賽事。",
  navEvents:"賽事・日程",navPlayers:"球員介紹・登記",navSteps:"參加流程",
  snapshotLead:"2026年12月15日當時的規劃。",
  snapshot:"時間與對戰組合均為暫定方案，不保證賽事舉辦、球員入選或參賽名額。時間以當地時間為準，並以最新正式公告為優先。免費參加意願登記無須付款。",
  tournamentsTitle:"2027年賽事・交流日程",
  officialDetails:"官方詳細資訊（日文）",
  playersTitle:"球員介紹・球員登記",
  playersIntro:"僅介紹已正式確定參加、且本人與家長的公開同意已確認的球員。目前尚無可公開的球員名單；提交參加意願的球員不會被視為確定名單。",
  joinTitle:"參加賽事・交流",
  joinBody:"先選擇希望參加的賽事，確認參加費用後完成正式報名與付款。無須辦理UNITED專用會員登記，也無須加入付費會員。已報名該賽事者無須重複報名。正式確認參加時所需的資訊將以非公開方式確認。",
  joinLink:"選擇希望參加的賽事",
  homeCourtTitle:"MY HOME COURT",
  homeCourtBody:"尚未決定賽事的球員，也可透過MY HOME COURT的免費RBA ID查看活動資訊與培育紀錄。既有會員直接登入即可，無須重新登記。ID登記與賽事報名各自獨立，並非參加的必要條件。",
  homeCourtLink:"免費RBA ID登記・登入",
  storyTitle:"從開姆尼茨到日本，再從日本到開姆尼茨。",
  storyBody:"2026年10月，開姆尼茨的青少年球員在Loibl教練的牽線下來到日本。2027年6月，換UNITED前往開姆尼茨。歡迎閱讀這段故事與第五屆Noah-Berge-Cup的賽事概要。",
  storyLink:"閱讀開姆尼茨的故事",
  storyHref:"/zh-tw/stories/chemnitz",
  stepsTitle:"正式參加流程",
  steps:[
   ["選擇賽事","確認日程、年齡與參加條件。"],
   ["參加意願・正式報名","進行免費意願登記，或於開放報名時完成正式報名。"],
   ["確認參加條件","需要確認參加條件時，總額、明細、取消條件與期限將以書面提供。"],
   ["同意・付款","同意條件後，將收到個人專用的付款通知。已付款者不會重複收費。"],
   ["確認收款","確認款項，並核對是否符合正式參加條件。"],
   ["參加確定","收到參加確定通知與集合資訊。僅公開已取得同意的球員。"],
  ],
  paymentNote:"費用與付款條件依每個企劃以書面確認。接待海外球隊來日及國際交流企劃，採全額單次前金。參加確定前，請勿預訂不可退費的交通或住宿。",
  policies:"安全・參加・取消方針",
 },"zh-cn":{
  headline:"留在现在的球队，迎接下一个挑战。",
  intro:"可依每场赛事以个人身份参加的培育·国际交流团队。我们重视每位球员的学习与上场机会，并与家长一起挑选下一场赛事。",
  navEvents:"赛事·日程",navPlayers:"球员介绍·登记",navSteps:"参加流程",
  snapshotLead:"2026年12月15日当时的规划。",
  snapshot:"时间与对战组合均为暂定方案，不保证赛事举办、球员入选或参赛名额。时间以当地时间为准，并以最新正式公告为优先。免费参加意愿登记无须付款。",
  tournamentsTitle:"2027年赛事·交流日程",
  officialDetails:"官方详细信息（日文）",
  playersTitle:"球员介绍·球员登记",
  playersIntro:"仅介绍已正式确定参加、且本人与家长的公开同意已确认的球员。目前尚无可公开的球员名单；提交参加意愿的球员不会被视为确定名单。",
  joinTitle:"参加赛事·交流",
  joinBody:"先选择希望参加的赛事，确认参加费用后完成正式报名与付款。无须办理UNITED专用会员登记，也无须加入付费会员。已报名该赛事者无须重复报名。正式确认参加时所需的信息将以非公开方式确认。",
  joinLink:"选择希望参加的赛事",
  homeCourtTitle:"MY HOME COURT",
  homeCourtBody:"尚未决定赛事的球员，也可通过MY HOME COURT的免费RBA ID查看活动信息与培育纪录。既有会员直接登录即可，无须重新登记。ID登记与赛事报名各自独立，并非参加的必要条件。",
  homeCourtLink:"免费RBA ID登记·登录",
  storyTitle:"从开姆尼茨到日本，再从日本到开姆尼茨。",
  storyBody:"2026年10月，开姆尼茨的青少年球员在Loibl教练的牵线下来到日本。2027年6月，换UNITED前往开姆尼茨。欢迎阅读这段故事与第五届Noah-Berge-Cup的赛事概要。",
  storyLink:"阅读开姆尼茨的故事",
  storyHref:"/zh-cn/stories/chemnitz",
  stepsTitle:"正式参加流程",
  steps:[
   ["选择赛事","确认日程、年龄与参加条件。"],
   ["参加意愿·正式报名","进行免费意愿登记，或于开放报名时完成正式报名。"],
   ["确认参加条件","需要确认参加条件时，总额、明细、取消条件与期限将以书面提供。"],
   ["同意·付款","同意条件后，将收到个人专用的付款通知。已付款者不会重复收费。"],
   ["确认收款","确认款项，并核对是否符合正式参加条件。"],
   ["参加确定","收到参加确定通知与集合信息。仅公开已取得同意的球员。"],
  ],
  paymentNote:"费用与付款条件依每个企划以书面确认。接待海外球队来日及国际交流企划，采全额单次前金。参加确定前，请勿预订不可退费的交通或住宿。",
  policies:"安全·参加·取消方针",
 },
 ko:{
  headline:"지금의 팀 그대로, 다음 도전으로.",
  intro:"대회마다 개인으로 참가할 수 있는 육성·국제교류 팀입니다. 모든 선수의 배움과 출전 기회를 소중히 여기며, 보호자와 함께 다음 대회를 선택합니다.",
  navEvents:"대회·일정",navPlayers:"선수 소개·등록",navSteps:"참가 절차",
  snapshotLead:"2026년 12월 15일 기준 계획입니다.",
  snapshot:"시간과 대진은 가안이며, 개최·선발·참가 자리를 보장하지 않습니다. 현지 시간 기준이며, 최신 공식 안내가 우선합니다. 무료 참가 희망 등록에는 결제가 필요 없습니다.",
  tournamentsTitle:"2027년 대회·교류 일정",
  officialDetails:"공식 상세 안내 (일본어)",
  playersTitle:"선수 소개·선수 등록",
  playersIntro:"정식으로 참가가 확정되고 본인과 보호자의 공개 동의가 확인된 선수만 소개합니다. 현재 공개 가능한 선수 명단은 없습니다. 참가 의향을 밝힌 선수를 확정 명단으로 취급하지 않습니다.",
  joinTitle:"대회·교류 참가",
  joinBody:"희망 대회를 선택하고 참가비를 확인한 뒤 공식 신청과 결제를 진행합니다. UNITED 전용 회원 등록이나 유료 회원 가입은 필요 없습니다. 이미 신청한 대회에는 다시 신청할 필요가 없습니다. 정식 확인 시 필요한 정보는 비공개로 확인합니다.",
  joinLink:"희망 대회 선택하기",
  homeCourtTitle:"MY HOME COURT",
  homeCourtBody:"대회가 정해지지 않은 경우에도 MY HOME COURT의 무료 RBA ID로 활동 정보와 육성 기록을 확인할 수 있습니다. 기존 회원은 로그인만 하면 되며 재등록은 필요 없습니다. ID 등록은 대회 신청과 별개이며 참가 필수 조건이 아닙니다.",
  homeCourtLink:"무료 RBA ID 등록·로그인",
  storyTitle:"켐니츠에서 일본으로. 그리고 일본에서 켐니츠로.",
  storyBody:"2026년 10월, 켐니츠의 유소년 선수들이 Loibl 코치의 다리로 일본에 왔습니다. 2027년 6월에는 UNITED가 켐니츠로 향합니다. 그 이야기와 제5회 Noah-Berge-Cup 개요를 정리했습니다.",
  storyLink:"켐니츠 이야기 읽기",
  storyHref:"/ko/stories/chemnitz",
  stepsTitle:"정식 참가까지의 흐름",
  steps:[
   ["대회 선택","일정, 연령, 참가 조건을 확인합니다."],
   ["참가 희망·정식 신청","무료 희망 등록 또는 접수 중인 공식 신청으로 진행합니다."],
   ["참가 조건 확인","참가 조건 확인이 필요한 경우 총액, 내역, 취소 조건, 기한을 서면으로 안내합니다."],
   ["동의·결제","조건 승인 후 본인 전용 결제 안내를 받습니다. 이미 결제한 경우 다시 결제하지 않습니다."],
   ["입금 확인","입금을 확인하고 정식 참가 조건 충족 여부를 확인합니다."],
   ["참가 확정","참가 확정 안내와 집합 안내를 받습니다. 공개 동의가 있는 선수만 소개합니다."],
  ],
  paymentNote:"비용과 결제 조건은 프로그램마다 서면으로 확인합니다. 해외 팀을 일본에 초청하는 교류 프로그램은 전액 일시 선입금입니다. 참가가 확정되기 전에 환불 불가한 교통·숙박 예약을 하지 마세요.",
  policies:"안전·참가·취소 방침",
 },
} as const;
function United2027HubOverseas({locale}:{locale:OverseasLocale}){
 const c=overseasCopy[locale];
 const visibleEvents=unitedEvents.filter(e=>e.kind!=="中止"&&e.stage!=="中止");
 return <section id="united-2027" aria-labelledby="united-2027-title" className="section-pad bg-[#F5F2EA] text-[#121110]">
  <div className="mx-auto max-w-6xl">
   <UnitedHeroI18n locale={locale}/>
   <p className="mt-6 border-l-4 border-[#B39A62] bg-white p-4 text-sm leading-7"><strong>{c.snapshotLead}</strong> {c.snapshot}</p>
   <article className="mt-6 bg-[#121110] p-5 text-[#F5F2EA] sm:p-6">
    <p className="text-xs font-bold tracking-widest text-[#B39A62]">RBA STORIES / CHEMNITZ</p>
    <h3 className="mt-2 text-xl font-black sm:text-2xl">{c.storyTitle}</h3>
    <p className="mt-2 text-sm leading-7">{c.storyBody}</p>
    <a href={c.storyHref} className="button button-orange mt-4">{c.storyLink} →</a>
   </article>
   <UnitedPhilosophyI18n locale={locale}/>
   <UnitedHowItPlaysI18n locale={locale}/>
   <UnitedValuePropsI18n locale={locale}/>
   <UnitedCalendarI18n locale={locale}/>
   <UnitedSeasonProofI18n locale={locale}/>
   <section id="united-tournaments" className="mt-12 scroll-mt-24">
    <h3 className="text-2xl font-black">{c.tournamentsTitle}</h3>
    <div className="mt-4 grid gap-4 md:grid-cols-2">
     {visibleEvents.map(e=><article id={"united-"+e.id} key={e.id} className="flex flex-col border border-[#121110]/15 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-lg font-black text-[#121110]">{formatDateRange(e.start,e.end,dateTags[locale])}</span><span className="bg-[#F5F2EA] px-3 py-1 text-xs font-bold">{stageLabels[e.stage]?.[locale]??e.stage}</span></div>
      <h4 className="mt-3 text-xl font-black">{titleFor(e,locale)}</h4>
      <p className="mt-2 flex-1 text-sm">{placeFor(e.place,locale)}</p>
      <a href={e.href??"/ja/united#united-2027"} hrefLang="ja" className="button button-dark mt-4">{c.officialDetails} →</a>
     </article>)}
    </div>
   </section>
   <UnitedCtaBandI18n locale={locale}/>
   <UnitedStatsI18n locale={locale}/>
   <section id="united-players" className="mt-12 scroll-mt-24 bg-white p-5 sm:p-8">
    <h3 className="text-2xl font-black">{c.playersTitle}</h3>
    <p className="mt-3 leading-7">{c.playersIntro}</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
     <article className="border border-[#121110]/15 p-4"><h4 className="font-bold">{c.joinTitle}</h4><p className="mt-2 text-sm leading-7">{c.joinBody}</p><a href="#united-tournaments" className="text-link mt-3">{c.joinLink}</a></article>
     <article className="border border-[#121110]/15 p-4"><h4 className="font-bold">{c.homeCourtTitle}</h4><p className="mt-2 text-sm leading-7">{c.homeCourtBody}</p><a href={localePath(locale,"my-homecourt")} className="text-link mt-3">{c.homeCourtLink}</a></article>
    </div>
   </section>
   <section id="united-fees" className="mt-12 scroll-mt-24 bg-[#121110] p-5 text-[#F5F2EA] sm:p-8">
    <h3 className="text-2xl font-black">{c.stepsTitle}</h3>
    <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{c.steps.map(([title,body],i)=><li key={title} className="border border-white/30 p-4"><span className="text-sm font-bold text-[#B39A62]">{i+1}. {title}</span><p className="mt-2 text-sm leading-7">{body}</p></li>)}</ol>
    <p className="mt-5 text-sm leading-7">{c.paymentNote}</p>
    <a href={localePath(locale,"policies")} className="text-link light-link mt-4">{c.policies}</a>
   </section>
   <UnitedSponsorsI18n locale={locale}/>
   <UnitedPaymentPolicyI18n locale={locale}/>
   <UnitedContactBandI18n locale={locale}/>
  </div>
 </section>;
}
