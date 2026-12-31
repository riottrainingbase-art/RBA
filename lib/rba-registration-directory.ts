import {quickKindAllowed} from "./registration-workflows.ts";
import { chibaDevelopmentLeague } from "./chiba-development-league.ts";
// Canonical public entry points, not payment links. Individual programme pages own prices,
// deadlines, capacity, legal terms and readiness; this index cannot authorize charging.
export type EntryMode="event"|"review"|"interest"|"membership"|"support"|"shop";
export type RegistrationEntry={id:string;title:string;detail:string;mode:EntryMode;href:string;until?:string};
export const registrationEntries:readonly RegistrationEntry[]=[
 {id:"taipei",title:"台北育成クリニック",detail:"12月11〜13日｜現地主催SPARTANSへ正式受付を確認",mode:"event",href:"/ja/events/taipei-development-clinic-2026",until:"2026-12-13T16:00:00+08:00"},
 {id:"miyako-jan23",title:"岩手・宮古クリニック",detail:"1月23日｜小5〜中3・各部25名・単発3,850円／全通し11,550円（税込）",mode:"event",href:"/ja/events/miyako-clinic-2027#entry",until:"2027-01-23T15:00:00+09:00"},
 {id:"shinshun-sc-2027",title:"仙台・新春S&Cクリニック",detail:"1月2・3日｜RTB（仙台）・U12／U15・各部15名・1部3,850円／両日7,700円（税込）",mode:"event",href:"/ja/events/shinshun-sc-clinic-2027#entry",until:"2027-01-03T14:00:00+09:00"},
 {id:"sendai-clinic-20270104",title:"仙台クリニック（1月4日）",detail:"1月4日｜仙台市太白区・小学生／中学生・早割と通常価格は正式ページで確認・各部15名",mode:"event",href:"/ja/events/sendai-clinic-2027-01-04#entry",until:"2027-01-04T15:00:00+09:00"},
 {id:"kobe-newyear-20270105",title:"神戸新春クリニック",detail:"1月5日 14:30〜17:00｜神戸市中央区内・U12／U15・3,850円（税込）",mode:"event",href:"/ja/events/kobe-20270105#entry"},
 {id:"sendai-2days-2027",title:"仙台・冬の2DAYSクリニック",detail:"1月30・31日｜仙台市内（会場調整中）・U12／U15・各回30名・無料参加希望登録",mode:"interest",href:"/ja/events/sendai-2days-clinic-2027",until:"2027-01-30T00:00:00+09:00"},
 {id:"nago",title:"沖縄・名護 育成クリニック",detail:"12月21日 18:00〜20:30｜小4〜中3・選手1名3,850円（税込）",mode:"event",href:"/ja/events/okinawa-unify-clinic-2026-12-21#entry",until:"2026-12-21T18:00:00+09:00"},
 {id:"saga",title:"佐賀 WINTER CLINIC",detail:"12月28・29日｜10プランから選択",mode:"event",href:"/ja/saga#entry",until:"2026-12-29T16:00:00+09:00"},
 {id:"okinawa",title:"沖縄国際ユースキャンプ",detail:"12月22〜24日｜通い・宿泊・居住地別の条件を確認",mode:"event",href:"/ja/events/okinawa-international-camp-2026/apply",until:"2026-12-22T09:00:00+09:00"},
 {id:"aichi",title:"愛知・豊田 1DAYクリニック",detail:"2月23日｜午前・午後・終日",mode:"event",href:"/ja/events/aichi-clinic-2027/apply",until:"2027-02-23T17:00:00+09:00"},
 {id:"chiba",title:"千葉・神崎 育成キャンプ",detail:"3月27・28日｜国内・海外参加",mode:"event",href:"/ja/events/chiba-development-camp-2027",until:"2027-03-28T16:15:00+09:00"},
 {id:chibaDevelopmentLeague.id,title:chibaDevelopmentLeague.title,detail:"1月24日 9:00〜13:00｜U10・U12チーム申込・1カテゴリー3,000円（税込）・承認後決済",mode:"review",href:chibaDevelopmentLeague.path,until:chibaDevelopmentLeague.start},
 {id:"shizugawa",title:"東北育成合宿",detail:"2月6・7日｜会場・受入条件は正式案内を確認",mode:"review",href:"/ja/events/shizugawa-united-2027",until:"2027-02-06T00:00:00+09:00"},
 {id:"rizehope",title:"RIZEHOPE JAPAN 2027",detail:"国内・海外チームと東北小5・6個人で受付を分離（小5は資格の事前相談）",mode:"review",href:"/ja/international/rizehope-japan-2027",until:"2027-02-27T00:00:00+09:00"},
 {id:"backbone",title:"BACKBONE CHIBA 2027 ROUND 1",detail:"2月21日｜育成クリニックと3×3・6,600円（税込）・公式ページで受付状況を確認",mode:"event",href:"/ja/events/backbone-chiba-2027-round1",until:"2027-02-21T09:00:00+09:00"},
 {id:"kobe",title:"神戸・グアム男子U14国際交流",detail:"1月6〜8日候補（1月9日試合なし）｜開催条件の確認・無料意向登録",mode:"review",href:"/ja/events/kobe-boys-u14-exchange-2027",until:"2027-01-05T00:00:00+09:00"},
 {id:"kanzaki-cup",title:"RBA × HBC KANZAKI INTERNATIONAL YOUTH CUP 2027（仮称）",detail:"3月27・28日｜神崎中学校体育館｜U12・U13｜チーム参加 66,000円（一括前金）",mode:"review",href:"/ja/events/chiba-development-camp-2027#kanzaki-cup",until:"2027-03-27T00:00:00+09:00"},
 {id:"fukuoka-u13",title:"RBA FUKUOKA GLOBAL YOUTH CUP 2027（仮称）",detail:"4月24・25日｜福岡・宗像エリアで会場調整中｜無料参加・協力意向登録",mode:"review",href:"/ja/events/fukuoka-global-youth-cup-2027",until:"2027-04-24T00:00:00+09:00"},
 {id:"nikaho",title:"にかほ育成クリニック",detail:"4月11日予定｜開催・正式受付条件を確認",mode:"interest",href:"/ja/events/nikaho-clinic-2027",until:"2027-04-11T00:00:00+09:00"},
 {id:"united",title:"RBA UNITED",detail:"国際交流・国内外の遠征｜編成・資格・条件の確認が必要",mode:"review",href:"/ja/united"},
 {id:"school",title:"仙台 U12・U15 スクール",detail:"体験・参加相談｜日時・受入条件の確認後に正式契約",mode:"interest",href:"/ja/sendai-school"},
 {id:"gream",title:"GREAM U15",detail:"地域別のクラブ・体験案内",mode:"interest",href:"/ja/gream"},
 {id:"dhub",title:"D-HUB",detail:"指導者教育・月額プログラム｜契約・更新条件を確認",mode:"membership",href:"/ja/d-hub"},
 {id:"homecourt",title:"MY HOME COURT",detail:"無料RBA ID・有料PLUSは別契約",mode:"membership",href:"/ja/my-homecourt"},
 {id:"torsten",title:"Torsten Loibl オンライン講習",detail:"LIVE終了｜録画の提供可否・視聴期限を確認。既払いは再購入不要",mode:"support",href:"/ja/events/torsten-loibl-online-clinic"},
 {id:"rtb",title:"Riot Training Base",detail:"体験・評価・個別／少人数・チーム相談｜日時と契約の確定後に決済",mode:"review",href:"/ja/rtb/reserve"},
 {id:"host",title:"地域開催・クリニック招致",detail:"無料相談・見積",mode:"interest",href:"/ja/clinic-request"},
 {id:"japan",title:"海外チームの日本遠征受入",detail:"日程・人数・競技条件と旅行見積は個別確認",mode:"review",href:"/ja/international/japan-experience"},
 {id:"partner",title:"企業・地域パートナー",detail:"協賛・共同開催・広告の相談",mode:"interest",href:"/ja/partners"},
 {id:"store",title:"RBA公式ウェア",detail:"サイズ・価格・配送・返品条件を確認して購入",mode:"shop",href:"/ja/store"},
 {id:"supporters",title:"RBA応援メンバー",detail:"任意の応援｜イベント参加費とは別",mode:"membership",href:"/ja/supporters"},
];
export const registrationModeLabels:Record<EntryMode,string>={event:"日程・申込方法を確認",review:"条件・正式受付を確認",interest:"無料相談・希望登録",membership:"内容・契約方法を確認",support:"録画・購入済みサポート",shop:"商品・購入方法を確認"};
export function visibleRegistrationEntries(now=Date.now()){return registrationEntries.filter(item=>!item.until||now<Date.parse(item.until))}

// Shared directory/page cutoff, evaluated on each server request.
export function isRegistrationEntryVisible(id:string,now=Date.now()){return visibleRegistrationEntries(now).some(entry=>entry.id===id);}

/** Presentation-only shortcuts to the existing official programme pages. The destination remains authoritative for readiness, eligibility and price. Never create a payment or bypass a form. */
export const paymentQuickKinds=["integrated","plan","individual"] as const;
export type PaymentQuickKind=typeof paymentQuickKinds[number];
const quickPaymentRoutes:readonly {id:string;kind:PaymentQuickKind;href?:string}[]=[
 {id:"kobe-newyear-20270105",kind:"integrated"},
 {id:"sendai-clinic-20270104",kind:"integrated"},
 {id:"nago",kind:"integrated"},
 {id:"miyako-jan23",kind:"integrated"},
 {id:"shinshun-sc-2027",kind:"integrated"},
 {id:"shizugawa",kind:"integrated",href:"/ja/events/shizugawa-united-2027/payment?programme=shizugawa"},
 {id:"saga",kind:"plan"},
 {id:"okinawa",kind:"plan"},
 {id:"aichi",kind:"plan"},
 {id:"chiba",kind:"plan",href:"/ja/events/chiba-development-camp-2027#registration"},
 {id:"rizehope",kind:"individual",href:"/ja/international/rizehope-japan-2027#choose"},
 {id:"backbone",kind:"individual"},
];
export function paymentQuickEntries(now=Date.now()){
 const visible=visibleRegistrationEntries(now);
 return quickPaymentRoutes.flatMap(route=>{
  const item=visible.find(entry=>entry.id===route.id);
  return item&&quickKindAllowed(route.id,route.kind)?[{...item,kind:route.kind,href:route.href??item.href}]:[];
 });
}

/** One request-time observation for both the quick list and remaining entries. */
export function registrationRequestTime(){return Date.now();}
