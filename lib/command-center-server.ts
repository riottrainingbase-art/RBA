import "server-only";
import {miyagiAccount,miyagiAdmin} from "@/lib/miyagi-united-server";
import Stripe from "stripe";
import {reconcile,type Payment,type LedgerRef} from "./command-center";
export const sourceSpecs=[
 {table:"clinic_registrations",key:"id",event:"unify-okinawa-2026",select:"id,event_slug,checkout_session_id,paid_at",filter:["event_slug","okinawa-clinic-2026-12-21"],pairs:[["checkout_session_id",null,"paid_at"]]},
 {table:"okinawa_camp_bookings",key:"checkout_session_id",event:"okinawa-camp-2026",select:"checkout_session_id,payment_intent_id,paid_at",pairs:[["checkout_session_id","payment_intent_id","paid_at"]]},
 {table:"okinawa_2026_day_pass_payments",key:"id",event:"okinawa-camp-2026",select:"id,checkout_session_id,payment_intent_id,paid_at",pairs:[["checkout_session_id","payment_intent_id","paid_at"]]},
 {table:"saga_winter_applications",key:"id",event:"saga-winter-2026",select:"id,stripe_session_id,stripe_payment_intent_id,paid_at",pairs:[["stripe_session_id","stripe_payment_intent_id","paid_at"]]},
 {table:"aichi_clinic_applications",key:"id",event:"aichi-2027",select:"id,stripe_session_id,stripe_payment_intent_id,paid_at",pairs:[["stripe_session_id","stripe_payment_intent_id","paid_at"]]},
 {table:"rizehope_2027_team_entries",key:"id",event:"rizehope-2027",select:"id,stripe_deposit_checkout_session_id,stripe_deposit_payment_intent_id,deposit_paid_at,stripe_balance_checkout_session_id,stripe_balance_payment_intent_id,balance_paid_at",pairs:[["stripe_deposit_checkout_session_id","stripe_deposit_payment_intent_id","deposit_paid_at"],["stripe_balance_checkout_session_id","stripe_balance_payment_intent_id","balance_paid_at"]]},
 {table:"rizehope_2027_united_players",key:"id",event:"rizehope-2027",select:"id,stripe_deposit_checkout_session_id,stripe_deposit_payment_intent_id,deposit_paid_at,stripe_balance_checkout_session_id,stripe_balance_payment_intent_id,balance_paid_at",pairs:[["stripe_deposit_checkout_session_id","stripe_deposit_payment_intent_id","deposit_paid_at"],["stripe_balance_checkout_session_id","stripe_balance_payment_intent_id","balance_paid_at"]]},
 {table:"backbone_chiba_2027_registrations",key:"id",event:"backbone-chiba-2027",select:"id,checkout_session_id,payment_intent_id,paid_at",pairs:[["checkout_session_id","payment_intent_id","paid_at"]]},
] as const;
type Source={table:string;event:string;rows:number|null};
const str=(v:unknown)=>typeof v==="string"&&v.length?v:null;
async function readLedgers(){
 const admin=miyagiAdmin();const sources:Source[]=[];const refs:LedgerRef[]=[];
 for(const spec of sourceSpecs){
  if(!admin){sources.push({table:spec.table,event:spec.event,rows:null});continue;}
  const local:LedgerRef[]=[];const seen=new Set<string>();let finished=false;
  try{
   for(let offset=0;offset<20000;offset+=500){
    let q=admin.from(spec.table).select(spec.select).order(spec.key).range(offset,offset+499);
    if("filter" in spec)q=q.eq(spec.filter[0],spec.filter[1]);
    const {data,error}=await q;if(error||!data)break;
    for(const raw of data){
     const row=raw as unknown as Record<string,unknown>;const id=str(row[spec.key]);if(!id||seen.has(id))throw Error("unstable pagination");seen.add(id);
     for(const [s,p,paid] of spec.pairs){const session=str(row[s]);const intent=p?str(row[p]):null;if(session||intent)local.push({source:spec.table,event:spec.event,session,intent,paid:!!row[paid]});}
    }
    if(data.length<500){finished=true;break;}
   }
  }catch{finished=false;}
  sources.push({table:spec.table,event:spec.event,rows:finished?seen.size:null});if(finished)refs.push(...local);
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
 const stripe=new Stripe(key,{timeout:10000,maxNetworkRetries:0});const rows:Payment[]=[];let cursor:string|undefined;
 for(let i=0;i<20;i++){
  const page=await stripe.checkout.sessions.list({status:"complete",limit:100,expand:["data.payment_intent.latest_charge"],...(cursor?{starting_after:cursor}:{})});
  for(const s of page.data){
   const p=typeof s.payment_intent==="object"?s.payment_intent:null;const c=p&&typeof p.latest_charge==="object"?p.latest_charge:null;
   rows.push({session:s.id,intent:p?.id??(typeof s.payment_intent==="string"?s.payment_intent:null),charge:c?.id??null,event:s.metadata?.event??null,intentEvent:p?.metadata?.event??null,currency:s.currency,amount:s.amount_total,received:p?.amount_received??null,captured:c?.amount_captured??null,refunded:c?.amount_refunded??null,paid:s.payment_status==="paid"&&s.mode==="payment",valid:!!(s.livemode&&p?.livemode&&c?.livemode&&p.status==="succeeded"&&c.status==="succeeded"&&c.paid&&c.captured&&p.currency===s.currency&&c.currency===s.currency&&(typeof c.payment_intent==="string"?c.payment_intent:c.payment_intent?.id)===p.id),disputed:c?.disputed??null});
  }
  if(!page.has_more)return rows;
  const next=page.data.at(-1)?.id;if(!next||next===cursor)throw Error("pagination_incomplete");cursor=next;
 }
 throw Error("pagination_limit");
}
export async function loadCommandCenter(){
 const startedAt=new Date().toISOString();
 const [stripe,db]=await Promise.all([readStripe().then(rows=>({rows,ok:true as const})).catch(()=>({rows:[],ok:false as const})),readLedgers()]);
 return {startedAt,finishedAt:new Date().toISOString(),stripeOK:stripe.ok,sources:db.sources,checked:stripe.ok?stripe.rows.length:null,result:stripe.ok?reconcile(stripe.rows,db.refs,db.available):null};
}
