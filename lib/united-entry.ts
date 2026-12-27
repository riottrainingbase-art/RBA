// Public route registry. Not payment or availability authority.
// Existing intake and hosted checkout only; no generic payment links.
import type {UnitedEvent} from "./united-2027";
export type EntryRoute = {kind:"full"|"interest"|"consult"|"closed"; href:string|null; label:string; explanation:string};
const confirmedInterestRoutes:Record<string,string>={
 "kansai-guam":"https://form.jotform.com/263188088558069",
 "rizehope":"https://form.jotform.com/263243952545057",
 "shenzhen":"https://form.jotform.com/263237260217048",
 "fukuoka":"/ja/my-homecourt/fukuoka-u13-2027",
 "kanzaki":"/ja/events/chiba-development-camp-2027#kanzaki-cup",
};
// Treat malformed dates and stale editorial states as non-actionable.
// This guards presentation only; existing checkout and server-side payment gates are unchanged.
function validCalendarDate(start:string){
 if(typeof start!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(start))return false;
 const utc=Date.parse(start+"T00:00:00Z");
 return Number.isFinite(utc)&&new Date(utc).toISOString().slice(0,10)===start;
}
export function entryRoute(event:UnitedEvent,now=new Date()):EntryRoute{
 if(!validCalendarDate(event.start)||!validCalendarDate(event.end)||event.start>event.end||!Number.isFinite(now.getTime()))return {kind:"closed",href:null,label:"新規受付なし",explanation:"日程を確認できないため、新規登録・決済はご案内できません。"};
 if(event.stage==="中止"||event.kind==="中止"||(event.kind!=="候補"&&now.getTime()>=Date.parse(event.start+"T00:00:00+09:00")))return {kind:"closed",href:null,label:"新規受付なし",explanation:"中止・日程経過のため新規登録と決済はできません。"};
 if(event.id==="shizugawa"&&event.stage==="公式受付確認"&&event.kind==="育成準備")return {kind:"full",href:"/ja/events/shizugawa-united-2027/payment?programme=shizugawa",label:"公式申込・決済へ",explanation:"選手と保護者情報の入力・規約同意・全額事前決済を同じStripe画面で行います。料金と受付状況は公式決済ページでご確認ください。"};
 const expectedStage=event.id==="shenzhen"?"見積調整":"無料意向";
 const href=event.kind==="国内交流"&&event.stage===expectedStage&&Object.hasOwn(confirmedInterestRoutes,event.id)?confirmedInterestRoutes[event.id]:null;
 if(href)return {kind:"interest",href,label:event.id==="rizehope"?"前金12,400円の参加希望へ":event.id==="kansai-guam"?"参加希望・個別見積へ":event.id==="shenzhen"?"保護者向け・個人の無料参加意向登録":"開催・参加条件を確認する",explanation:"希望登録時の決済は不要です。参加資格・見積・提供条件確定後、保護者へ個別の支払案内を行います。"};
 return {kind:"consult",href:"/ja/contact",label:"日程・個別見積を相談する",explanation:"正式募集前です。希望大会名を添えてご相談ください。参加枠や予約の確約・決済はありません。"};
}
export function getEntryEvent(unitedEvents:readonly UnitedEvent[],id:unknown){return typeof id==="string"?unitedEvents.find(event=>event.id===id):undefined;}
export function entryPath(id:string){return "/ja/united/apply?event="+encodeURIComponent(id);}

// Keep the first screen actionable: only currently open existing intake/payment routes.
// The complete annual calendar still lists future, cancelled and consultation-only events.
export function quickEntries(events:readonly UnitedEvent[],now=new Date()){
 return events.map(event=>({event,route:entryRoute(event,now)}))
  .filter(item=>item.route.kind==="full"||item.route.kind==="interest")
  .sort((a,b)=>Number(b.route.kind==="full")-Number(a.route.kind==="full")||a.event.start.localeCompare(b.event.start));
}

// This is presentation priority only; an interest form never authorizes payment.
export function paymentPriority(event:UnitedEvent,route:EntryRoute):"pay-now"|"quote-deposit"|"pending"{
 if(route.kind==="full")return "pay-now";
 if(route.kind==="interest"&&(event.id==="rizehope"||event.id==="kansai-guam"))return "quote-deposit";
 return "pending";
}
