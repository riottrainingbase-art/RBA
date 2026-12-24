import "server-only";
import {miyagiAccount,miyagiAdmin} from "@/lib/miyagi-united-server";
import Stripe from "stripe";
import {reconcile,metadataEvent,canonicalEvent,receiptStage,type ReceiptStage,type Payment,type LedgerRef} from "./command-center";
import {readJotform,readManagement} from "./command-center-sources";
import {sourceStates} from "./command-center-operations";
import {aggregateHostedLinks,hostedEvents,type LinkEvidence} from "./command-center-payment-gates";
export const sourceSpecs=[
 {table:"clinic_registrations",key:"id",event:"unify-okinawa-2026",select:"id,event_slug,checkout_session_id,paid_at,status",filter:["event_slug","okinawa-clinic-2026-12-21"],pairs:[["checkout_session_id",null,"paid_at"]]},
 {table:"okinawa_camp_bookings",key:"checkout_session_id",event:"okinawa-camp-2026",select:"checkout_session_id,payment_intent_id,paid_at,booking_status",pairs:[["checkout_session_id","payment_intent_id","paid_at"]]},
 {table:"okinawa_2026_day_pass_payments",key:"id",event:"okinawa-camp-2026",select:"id,checkout_session_id,payment_intent_id,paid_at,status",pairs:[["checkout_session_id","payment_intent_id","paid_at"]]},
 {table:"saga_winter_applications",key:"id",event:"saga-winter-2026",select:"id,stripe_session_id,stripe_payment_intent_id,paid_at,status",pairs:[["stripe_session_id","stripe_payment_intent_id","paid_at"]]},
 {table:"aichi_clinic_applications",key:"id",event:"aichi-2027",select:"id,stripe_session_id,stripe_payment_intent_id,paid_at,status",pairs:[["stripe_session_id","stripe_payment_intent_id","paid_at"]]},
 {table:"rizehope_2027_team_entries",key:"id",event:"rizehope-2027",select:"id,stripe_deposit_checkout_session_id,stripe_deposit_payment_intent_id,deposit_paid_at,stripe_balance_checkout_session_id,stripe_balance_payment_intent_id,balance_paid_at,status",pairs:[["stripe_deposit_checkout_session_id","stripe_deposit_payment_intent_id","deposit_paid_at"],["stripe_balance_checkout_session_id","stripe_balance_payment_intent_id","balance_paid_at"]]},
 {table:"rizehope_2027_united_players",key:"id",event:"rizehope-2027",select:"id,stripe_deposit_checkout_session_id,stripe_deposit_payment_intent_id,deposit_paid_at,stripe_balance_checkout_session_id,stripe_balance_payment_intent_id,balance_paid_at,status",pairs:[["stripe_deposit_checkout_session_id","stripe_deposit_payment_intent_id","deposit_paid_at"],["stripe_balance_checkout_session_id","stripe_balance_payment_intent_id","balance_paid_at"]]},
 {table:"backbone_chiba_2027_registrations",key:"id",event:"backbone-chiba-2027",select:"id,checkout_session_id,payment_intent_id,paid_at,status",pairs:[["checkout_session_id","payment_intent_id","paid_at"]]},
 {table:"kobe_u14_united_payments",key:"id",event:"kobe-u14-2027",select:"id,deposit_checkout_session_id,deposit_payment_intent_id,deposit_paid_at,balance_checkout_session_id,balance_payment_intent_id,balance_paid_at,status",pairs:[["deposit_checkout_session_id","deposit_payment_intent_id","deposit_paid_at"],["balance_checkout_session_id","balance_payment_intent_id","balance_paid_at"]]},
 {table:"kobe_u14_deposit_applications",key:"id",event:"kobe-u14-2027",select:"id,stripe_deposit_session_id,stripe_deposit_payment_intent_id,deposit_paid_at,stripe_balance_session_id,stripe_balance_payment_intent_id,balance_paid_at,status",pairs:[["stripe_deposit_session_id","stripe_deposit_payment_intent_id","deposit_paid_at"],["stripe_balance_session_id","stripe_balance_payment_intent_id","balance_paid_at"]]},
 {table:"miyagi_united_applications",key:"id",event:"shizugawa-2027",select:"id,programme,stripe_session_id,stripe_payment_intent_id,paid_at,status",filter:["programme","shizugawa"],pairs:[["stripe_session_id","stripe_payment_intent_id","paid_at"]]},
] as const;
type Source={table:string;event:string;rows:number|null;states:Record<string,number>|null};
// Only established full-payment event contracts infer a full stage from a single paid-at field.
const ledgerStage=(event:string,field:string):ReceiptStage=>field.includes("deposit")?"deposit":field.includes("balance")?"balance":["saga-winter-2026","aichi-2027","backbone-chiba-2027","unify-okinawa-2026"].includes(event)?"full":"unknown";
const str=(v:unknown)=>typeof v==="string"&&v.length?v:null;
async function readLedgers(){
 const admin=miyagiAdmin();const sources:Source[]=[];const refs:LedgerRef[]=[];
 for(const spec of sourceSpecs){
  if(!admin){sources.push({table:spec.table,event:spec.event,rows:null,states:null});continue;}
  const local:LedgerRef[]=[];const seen=new Set<string>();let finished=false;const stateRows:Record<string,unknown>[]=[];let expected:number|null=null;
  try{
   for(let offset=0;offset<20000;offset+=500){
    let q=admin.from(spec.table).select(spec.select,{count:"exact"}).order(spec.key).range(offset,offset+499);
    if("filter" in spec)q=q.eq(spec.filter[0],spec.filter[1]);
    const {data,error,count}=await q;if(error||!data||count===null||!Number.isSafeInteger(count)||count<0||(expected!==null&&count!==expected))break;expected=count;
    for(const raw of data){
     const row=raw as unknown as Record<string,unknown>;const id=str(row[spec.key]);if(!id||seen.has(id))throw Error("unstable pagination");seen.add(id);stateRows.push(row);
     for(const [s,p,paid] of spec.pairs){const session=str(row[s]);const intent=p?str(row[p]):null;if(session||intent)local.push({source:spec.table,event:spec.event,session,intent,paid:typeof row[paid]==="string"&&Number.isFinite(Date.parse(row[paid] as string)),stage:ledgerStage(spec.event,paid)});}
    }
    if(seen.size===expected){finished=true;break;}if(data.length<500||seen.size>expected)break;
   }
  }catch{finished=false;}
  sources.push({table:spec.table,event:spec.event,rows:finished?seen.size:null,states:finished?sourceStates(stateRows,spec.table==="okinawa_camp_bookings"?"booking_status":"status"):null});if(finished)refs.push(...local);
 }
 const available=new Set(sources.filter(s=>sources.filter(x=>x.event===s.event).every(x=>x.rows!==null)).map(s=>s.event));
 return {sources,refs,available};
}
async function readStripe(){
 // No fallback to other business accounts. Use a dedicated restricted key if provisioned.
 const key=process.env.RBA_COMMAND_CENTER_STRIPE_READ_KEY;
 if(!key||!/^rk_live_/.test(key))throw Error("read_key_missing");
 const response=await fetch("https://api.stripe.com/v1/account",{headers:{Authorization:"Bearer "+key},cache:"no-store",signal:AbortSignal.timeout(5000)});
 if(!response.ok||(await response.json() as {id?:string}).id!==miyagiAccount)throw Error("account_unverified");
 const stripe=new Stripe(key,{timeout:10000,maxNetworkRetries:0});const rows:Payment[]=[];const seen=new Set<string>();let cursor:string|undefined;
 for(let i=0;i<20;i++){
  const page=await stripe.checkout.sessions.list({status:"complete",limit:100,expand:["data.payment_intent.latest_charge"],...(cursor?{starting_after:cursor}:{})});
  for(const s of page.data){
   if(!s.id||seen.has(s.id))throw Error("duplicate_checkout_page");seen.add(s.id);
   const p=typeof s.payment_intent==="object"?s.payment_intent:null;const c=p&&typeof p.latest_charge==="object"?p.latest_charge:null;
   rows.push({session:s.id,intent:p?.id??(typeof s.payment_intent==="string"?s.payment_intent:null),charge:c?.id??null,event:metadataEvent(s.metadata),intentEvent:metadataEvent(p?.metadata),currency:s.currency,amount:s.amount_total,received:p?.amount_received??null,captured:c?.amount_captured??null,refunded:c?.amount_refunded??null,stage:receiptStage(s.metadata?.stage??s.metadata?.payment_stage),intentStage:receiptStage(p?.metadata?.stage??p?.metadata?.payment_stage),paid:s.status==="complete"&&s.payment_status==="paid"&&s.mode==="payment",valid:!!(s.livemode&&p?.livemode&&c?.livemode&&p.status==="succeeded"&&c.status==="succeeded"&&c.paid&&c.captured&&p.currency===s.currency&&c.currency===s.currency&&p.amount===s.amount_total&&c.amount===s.amount_total&&c.refunded===(c.amount_refunded===c.amount)&&(typeof c.payment_intent==="string"?c.payment_intent:c.payment_intent?.id)===p.id),disputed:c?.disputed??null});
  }
  if(!page.has_more)return rows;
  const next=page.data.at(-1)?.id;if(!next||next===cursor)throw Error("pagination_incomplete");cursor=next;
 }
 throw Error("pagination_limit");
}
/** Successful PaymentIntents outside the complete Checkout set are review-only,
 * never silently added to receipts or treated as participants. */
async function readOutsideCheckout(checkouts:Payment[]){
 const key=process.env.RBA_COMMAND_CENTER_STRIPE_READ_KEY;
 if(!key||!/^rk_live_/.test(key))return null;
 try{
  const stripe=new Stripe(key,{timeout:10000,maxNetworkRetries:0});
  const response=await fetch("https://api.stripe.com/v1/account",{headers:{Authorization:"Bearer "+key},cache:"no-store",signal:AbortSignal.timeout(5000)});
  if(!response.ok||(await response.json() as {id?:string}).id!==miyagiAccount)return null;
  const matched=new Set(checkouts.map(c=>c.intent).filter(Boolean));
  const groups:Record<string,{count:number;amount:number;refund:number;net:number;disputes:number}>={};const seen=new Set<string>();let cursor:string|undefined;
  for(let i=0;i<20;i++){
   const page=await stripe.paymentIntents.list({limit:100,expand:["data.latest_charge"],...(cursor?{starting_after:cursor}:{})});
   for(const p of page.data){
    if(seen.has(p.id))return null;seen.add(p.id);
    if(matched.has(p.id)||!p.livemode||p.status!=="succeeded")continue;
    const event=canonicalEvent(metadataEvent(p.metadata));if(!event)continue;
    const c=typeof p.latest_charge==="object"?p.latest_charge:null;
    if(!c||!c.livemode||!c.paid||!c.captured||c.status!=="succeeded"||c.currency!==p.currency||c.amount_captured!==p.amount_received||c.amount!==p.amount_received||p.amount!==p.amount_received||(typeof c.payment_intent==="string"?c.payment_intent:c.payment_intent?.id)!==p.id||!Number.isSafeInteger(p.amount_received)||p.amount_received<=0||!Number.isSafeInteger(c.amount_refunded)||c.amount_refunded<0||c.amount_refunded>p.amount_received||typeof c.disputed!=="boolean"||c.refunded!==(c.amount_refunded===c.amount))return null;
    const k=event+"|"+p.currency;const g=groups[k]??{count:0,amount:0,refund:0,net:0,disputes:0};g.count++;g.amount+=p.amount_received;g.refund+=c.amount_refunded;g.net+=p.amount_received-c.amount_refunded;if(c.disputed)g.disputes++;groups[k]=g;
   }
   if(!page.has_more)return groups;
   const next=page.data.at(-1)?.id;if(!next||next===cursor)return null;cursor=next;
  }
 }catch{/* partial data not returned */}
 return null;
}
/** Separate GET-only configuration evidence. Never return link URLs, metadata, or application identifiers. */
async function readHostedLinks(){
 const key=process.env.RBA_COMMAND_CENTER_STRIPE_READ_KEY;
 if(!key||!/^rk_live_/.test(key))return null;
 try{
  const response=await fetch("https://api.stripe.com/v1/account",{headers:{Authorization:"Bearer "+key},cache:"no-store",signal:AbortSignal.timeout(5000)});
  if(!response.ok||(await response.json() as {id?:string}).id!==miyagiAccount)return null;
  const stripe=new Stripe(key,{timeout:10000,maxNetworkRetries:0});
  const rows:LinkEvidence[]=[];const seen=new Set<string>();let cursor:string|undefined;
  for(let i=0;i<20;i++){
   const page=await stripe.paymentLinks.list({limit:100,expand:["data.line_items"],...(cursor?{starting_after:cursor}:{})});
   for(const l of page.data){
    if(seen.has(l.id))return null;seen.add(l.id);
    const m=l.metadata||{};
    if(!(hostedEvents as readonly string[]).includes(m.event))continue;
    const lines=l.line_items;const complete=!!lines&&!lines.has_more;
    const line=complete&&lines.data.length===1?lines.data[0]:null;
    const quota=l.restrictions?.completed_sessions;
    rows.push({event:m.event,plan:m.plan||"",form:m.application_form||m.form_id||"",audience:m.audience||"",stage:m.stage||"",tier:m.tier||"",active:l.active,live:l.livemode,limit:quota?.limit??null,count:quota?.count??null,required:l.custom_fields.filter(f=>!f.optional).map(f=>f.key),amount:line?.price?.unit_amount??null,currency:line?.price?.currency??null,quantity:line?.quantity??null,oneTime:line?.price?.type==="one_time",taxInclusive:line?.price?.tax_behavior==="inclusive",complete});
   }
   if(!page.has_more)return {count:seen.size,groups:aggregateHostedLinks(rows,Date.now()),completedAt:new Date().toISOString()};
   const next=page.data.at(-1)?.id;if(!next||next===cursor)return null;cursor=next;
  }
 }catch{/* no partial or private provider data */}
 return null;
}

export async function loadCommandCenter(){
 if(process.env.RBA_COMMAND_CENTER_ENABLED!=="true")throw Error("command_center_disabled");
 const startedAt=new Date().toISOString();
 const [stripe,db,jotform,management,hostedLinks]=await Promise.all([readStripe().then(rows=>({rows,ok:true as const})).catch(()=>({rows:[],ok:false as const})),readLedgers(),readJotform(),readManagement(),readHostedLinks()]);
 const outsideCheckout=stripe.ok?await readOutsideCheckout(stripe.rows):null;
 return {jotform,management,outsideCheckout,hostedLinks,startedAt,finishedAt:new Date().toISOString(),stripeOK:stripe.ok,sources:db.sources,checked:stripe.ok?stripe.rows.length:null,result:stripe.ok?reconcile(stripe.rows,db.refs,db.available):null};
}
