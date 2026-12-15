/** Read-only reconciliation. Amounts remain in Stripe minor units. No PII. */
export const eventCatalog = [
 {key:"unify-okinawa-2026",label:"沖縄・久志クリニック",date:"2026-12-21",aliases:["rba_unify_okinawa_clinic_20261221"]},
 {key:"okinawa-camp-2026",label:"沖縄国際ユースキャンプ",date:"2026-12-22〜24",aliases:["okinawa_camp_2026","okinawa_international_youth_camp_20261222_24","okinawa_20261222"]},
 {key:"saga-winter-2026",label:"佐賀 WINTER CLINIC",date:"2026-12-28〜29",aliases:["rba_saga_fukuoka_winter_2026"]},
 {key:"aichi-2027",label:"愛知・豊田クリニック",date:"2027-02-23",aliases:["rba_aichi_clinic_2027"]},
 {key:"rizehope-2027",label:"RIZEHOPE JAPAN",date:"2027-02-27〜28",aliases:["rizehope_japan_2027"]},
 {key:"shizugawa-2027",label:"志津川育成合宿",date:"2027",aliases:["shizugawa_camp_2027"]},
 {key:"backbone-chiba-2027",label:"BACKBONE CHIBA",date:"2027-02-21",aliases:["backbone_chiba_2027_round1","backbone_chiba_2027"]},
 {key:"chiba-league-2027",label:"千葉育成リーグ",date:"2027-01-24",aliases:["chiba-development-league-2027-01-24"]},
 {key:"kobe-u14-2027",label:"神戸U14国際交流",date:"2027-01（企画）",aliases:["rba_kobe_boys_u14_2027"]},
 {key:"chiba-camp-2027",label:"千葉育成キャンプ",date:"2027-03-27〜28",aliases:[]},
 {key:"shinjo-2027",label:"新庄クリニック",date:"2027-02-14",aliases:["shinjo-2027-02-14"]},
 {key:"tsuruoka-2027",label:"鶴岡・庄内クリニック",date:"2027-01-16（条件確認）",aliases:[]},
 {key:"niiza-2027",label:"新座・清瀬クリニック",date:"2027-01-17（条件確認）",aliases:[]},
 {key:"fukuoka-u13-2027",label:"福岡U13日比国際交流",date:"2027（調整）",aliases:[]},
 {key:"tokyo-spring-2027",label:"東京春季クリニック",date:"2027（先行案内）",aliases:[]},
 {key:"incheon-2027",label:"韓国・仁川交流",date:"2027（先行案内）",aliases:[]},
 {key:"hainan-2027",label:"海南島国際大会",date:"2027-05（企画）",aliases:[]},
] as const;
/** Match explicit event metadata only. Never guess from free text, email, or amount. */
export function canonicalEvent(alias:string|null|undefined){
 return eventCatalog.find(e=>(e.aliases as readonly string[]).includes(alias??""))?.key??null;
}
export function metadataEvent(metadata:Record<string,string>|null|undefined){
 if(!metadata)return null;
 if(metadata.event==="rba_miyagi_united_2027"){
  if(metadata.programme==="shizugawa")return "shizugawa_camp_2027";
  // The legacy Miyagi individual programme must not be treated as a current RIZEHOPE deposit.
  return metadata.event;
 }
 return metadata.event||metadata.programme_id||null;
}
export type ReceiptStage = "full"|"deposit"|"balance"|"unknown";
export type StageBucket={count:number;gross:number;refund:number;net:number};
export function receiptStage(value:string|null|undefined):ReceiptStage{return value==="full_prepay"?"full":value==="full"||value==="deposit"||value==="balance"?value:"unknown";}
export type Payment = {session:string;intent:string|null;charge:string|null;event:string|null;intentEvent:string|null;currency:string|null;amount:number|null;received:number|null;captured:number|null;refunded:number|null;paid:boolean;valid:boolean;disputed:boolean|null;stage?:ReceiptStage;intentStage?:ReceiptStage};
export type LedgerRef = {source:string;event:string;session:string|null;intent:string|null;paid:boolean;stage?:ReceiptStage};
type Bucket={event:string;currency:string;count:number;gross:number;refund:number;net:number;disputed:number;dbIdMatched:number;unmatched:number;dbUnknown:number;dbMatchedNet:number;unmatchedNet:number;dbUnknownNet:number;disputedNet:number;reviewCount:number;reviewNet:number;stages:Record<ReceiptStage,StageBucket>};
const emptyStage=():StageBucket=>({count:0,gross:0,refund:0,net:0});
const validMinor=(v:number|null):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=0;
export function reconcile(payments:Payment[],refs:LedgerRef[],available:ReadonlySet<string>){
 const groups=new Map<string,Bucket>();const anomalies:Record<string,number>={};const bump=(k:string)=>{anomalies[k]=(anomalies[k]||0)+1;};
 const byIntent=new Map<string,Payment[]>();const bySession=new Map<string,number>();const byCharge=new Map<string,number>();
 for(const p of payments){bySession.set(p.session,(bySession.get(p.session)||0)+1);if(p.charge)byCharge.set(p.charge,(byCharge.get(p.charge)||0)+1);if(!p.paid){bump("complete_unpaid");continue;}if(!p.intent){bump("missing_intent");continue;}const list=byIntent.get(p.intent)||[];list.push(p);byIntent.set(p.intent,list);}
 for(const list of byIntent.values()){
  if(list.length!==1){bump("duplicate_intent");continue;}
  const p=list[0];
  if((bySession.get(p.session)||0)!==1||!p.charge||(byCharge.get(p.charge)||0)!==1){bump("duplicate_or_missing_charge_session");continue;}
  if(p.event&&p.intentEvent&&p.event!==p.intentEvent&&(!canonicalEvent(p.event)||canonicalEvent(p.event)!==canonicalEvent(p.intentEvent))){bump("event_conflict");continue;}
  const event=canonicalEvent(p.event||p.intentEvent);
  if(!event){bump("unclassified_or_other_event");continue;}
  if(!p.valid||!p.currency||!/^[a-z]{3}$/.test(p.currency)||!validMinor(p.amount)||p.amount===0||!validMinor(p.received)||!validMinor(p.captured)||!validMinor(p.refunded)||p.received!==p.amount||p.captured!==p.amount||p.refunded>p.amount||p.disputed===null){bump("payment_verification_failed");continue;}
  const key=event+"|"+p.currency;
  const g=groups.get(key)||{event,currency:p.currency,count:0,gross:0,refund:0,net:0,disputed:0,dbIdMatched:0,unmatched:0,dbUnknown:0,dbMatchedNet:0,unmatchedNet:0,dbUnknownNet:0,disputedNet:0,reviewCount:0,reviewNet:0,stages:{full:emptyStage(),deposit:emptyStage(),balance:emptyStage(),unknown:emptyStage()}};
  g.count++;g.gross+=p.amount;g.refund+=p.refunded;const net=p.amount-p.refunded;g.net+=net;if(p.disputed){g.disputed++;g.disputedNet+=net;}
  const candidates=refs.filter(r=>r.intent===p.intent||r.session===p.session);
  const candidate=candidates.length===1&&candidates[0].event===event&&candidates[0].intent===p.intent&&candidates[0].session===p.session&&candidates[0].paid?candidates[0]:null;
  const observed=[receiptStage(p.stage),receiptStage(p.intentStage)].filter(x=>x!=="unknown");
  const ledgerStage=receiptStage(candidate?.stage);
  const stageConflict=new Set([...observed,...(ledgerStage==="unknown"?[]:[ledgerStage])]).size>1;
  // A partial event read cannot establish a unique owner even when one row matches.
  const matched=available.has(event)&&candidate!==null&&!stageConflict;
  if(!available.has(event)){g.dbUnknown++;g.dbUnknownNet+=net;}
  else if(matched){g.dbIdMatched++;g.dbMatchedNet+=net;}
  else {g.unmatched++;g.unmatchedNet+=net;if(candidates.length>0)bump("ledger_id_or_state_conflict");}
  if(stageConflict)bump("payment_stage_conflict");
  // Stage classification requires a complete ledger and two matching transaction IDs;
  // metadata alone is never sufficient for an authoritative deposit/balance split.
  const stage=matched?ledgerStage:"unknown";
  const bucket=g.stages[stage];bucket.count++;bucket.gross+=p.amount;bucket.refund+=p.refunded;bucket.net+=net;
  // Non-additive, independent review subset. A matching ID does not clear financial exceptions.
  if(p.refunded>0||p.disputed||!matched||stage==="unknown"){g.reviewCount++;g.reviewNet+=net;}
  groups.set(key,g);
 }
 return {groups:[...groups.values()],anomalies};
}
