/** Read-only reconciliation. Amounts remain in Stripe minor units. No PII. */
export const eventCatalog = [
 {key:"unify-okinawa-2026",label:"沖縄・久志クリニック",date:"2026-12-21",aliases:["rba_unify_okinawa_clinic_20261221"]},
 {key:"okinawa-camp-2026",label:"沖縄国際ユースキャンプ",date:"2026-12-22〜24",aliases:["okinawa_camp_2026","okinawa_international_youth_camp_20261222_24","okinawa_20261222"]},
 {key:"saga-winter-2026",label:"佐賀 WINTER CLINIC",date:"2026-12-28〜29",aliases:["rba_saga_fukuoka_winter_2026"]},
 {key:"aichi-2027",label:"愛知・豊田クリニック",date:"2027-02-23",aliases:["rba_aichi_clinic_2027"]},
 {key:"rizehope-2027",label:"RIZEHOPE JAPAN",date:"2027-02-27〜28",aliases:["rizehope_japan_2027"]},
 {key:"shizugawa-2027",label:"志津川育成合宿",date:"2027",aliases:["shizugawa_camp_2027"]},
 {key:"backbone-chiba-2027",label:"BACKBONE CHIBA",date:"2027",aliases:["backbone_chiba_2027"]},
] as const;
export type Payment = {session:string;intent:string|null;charge:string|null;event:string|null;intentEvent:string|null;currency:string|null;amount:number|null;received:number|null;captured:number|null;refunded:number|null;paid:boolean;valid:boolean;disputed:boolean|null};
export type LedgerRef = {source:string;event:string;session:string|null;intent:string|null;paid:boolean};
type Bucket={event:string;currency:string;count:number;gross:number;refund:number;net:number;disputed:number;dbIdMatched:number;unmatched:number;dbUnknown:number};
const validMinor=(v:number|null):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=0;
export function reconcile(payments:Payment[],refs:LedgerRef[],available:ReadonlySet<string>){
 const groups=new Map<string,Bucket>();const anomalies:Record<string,number>={};const bump=(k:string)=>{anomalies[k]=(anomalies[k]||0)+1;};
 const byIntent=new Map<string,Payment[]>();const bySession=new Map<string,number>();const byCharge=new Map<string,number>();
 for(const p of payments){bySession.set(p.session,(bySession.get(p.session)||0)+1);if(p.charge)byCharge.set(p.charge,(byCharge.get(p.charge)||0)+1);if(!p.paid){bump("complete_unpaid");continue;}if(!p.intent){bump("missing_intent");continue;}const list=byIntent.get(p.intent)||[];list.push(p);byIntent.set(p.intent,list);}
 for(const list of byIntent.values()){
  if(list.length!==1){bump("duplicate_intent");continue;}
  const p=list[0];
  if((bySession.get(p.session)||0)!==1||!p.charge||(byCharge.get(p.charge)||0)!==1){bump("duplicate_or_missing_charge_session");continue;}
  if(p.event&&p.intentEvent&&p.event!==p.intentEvent){bump("event_conflict");continue;}
  const alias=p.event||p.intentEvent;
  const event=eventCatalog.find(e=>e.aliases.some(a=>a===alias))?.key;
  if(!event){bump("unclassified_or_other_event");continue;}
  if(!p.valid||!p.currency||!/^[a-z]{3}$/.test(p.currency)||!validMinor(p.amount)||p.amount===0||!validMinor(p.received)||!validMinor(p.captured)||!validMinor(p.refunded)||p.received!==p.amount||p.captured!==p.amount||p.refunded>p.amount||p.disputed===null){bump("payment_verification_failed");continue;}
  const key=event+"|"+p.currency;
  const g=groups.get(key)||{event,currency:p.currency,count:0,gross:0,refund:0,net:0,disputed:0,dbIdMatched:0,unmatched:0,dbUnknown:0};
  g.count++;g.gross+=p.amount;g.refund+=p.refunded;g.net+=p.amount-p.refunded;if(p.disputed)g.disputed++;
  const candidates=refs.filter(r=>r.intent===p.intent||r.session===p.session);
  if(candidates.length===1&&candidates[0].event===event&&candidates[0].intent===p.intent&&candidates[0].session===p.session&&candidates[0].paid)g.dbIdMatched++;
  else if(!available.has(event))g.dbUnknown++;
  else {g.unmatched++;if(candidates.length>0)bump("ledger_id_or_state_conflict");}
  groups.set(key,g);
 }
 return {groups:[...groups.values()],anomalies};
}
