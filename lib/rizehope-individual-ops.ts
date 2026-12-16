import "server-only";
import {createClient} from "@/lib/supabase/server";
import {requireCommandCenterOwner} from "@/lib/command-center-owner";
import {miyagiAccount,miyagiAdmin,miyagiStripe,miyagiOrigin} from "@/lib/miyagi-united-server";
import {verifyRegistrationReceipt} from "@/lib/registration-evidence";
import type Stripe from "stripe";

export const EVENT="rizehope_japan_2027";
export const PLAN="united_individual_deposit";
export const PRICE="price_1UhUMwRXDnnSs6XNOYH1IWup";
export const FORM="263243952545057";
export const PATH="/ja/my-homecourt/app/command-center/rizehope";
export const PRODUCT="rba_rizehope_2027_united_individual_deposit";
export const WEBHOOK_PATH="/api/commerce/rizehope-united-webhook";
export const TOTAL=24800, DEPOSIT=12400, BALANCE=12400;
export type Player={id:string;team_entry_id:string|null;guardian_email:string;guardian_name:string;region:string;source_form_id:string;source_submission_id:string;source_submitted_at:string;status:string;terms_version:string|null;terms_evidence_reference:string|null;terms_accepted_at:string|null;total_jpy:number|null;deposit_jpy:number|null;balance_jpy:number|null;stripe_deposit_checkout_session_id:string|null;stripe_deposit_payment_intent_id:string|null;deposit_paid_at:string|null};
export const playerFields="id,team_entry_id,guardian_email,guardian_name,region,source_form_id,source_submission_id,source_submitted_at,status,terms_version,terms_evidence_reference,terms_accepted_at,total_jpy,deposit_jpy,balance_jpy,stripe_deposit_checkout_session_id,stripe_deposit_payment_intent_id,deposit_paid_at";

export async function ownerDb(){
 await requireCommandCenterOwner("/ja/my-homecourt/app/command-center");
 const db=await createClient();
 const {data:{user},error}=await db.auth.getUser();
 if(error||!user||!user.email_confirmed_at)throw Error("owner_auth");
 const {data:profile,error:pe}=await db.from("profiles").select("role").eq("id",user.id).single();
 if(pe||profile?.role!=="admin")throw Error("admin_required");
 return {db,user};
}
export function priceGate(p:Player){
 return p.source_form_id===FORM&&p.status==="approved_pending_deposit"&&!!p.team_entry_id&&!!p.terms_version&&!!p.terms_accepted_at&&!!p.terms_evidence_reference&&p.total_jpy===TOTAL&&p.deposit_jpy===DEPOSIT&&p.balance_jpy===BALANCE&&!p.deposit_paid_at&&!p.stripe_deposit_payment_intent_id;
}
export async function authenticatedStripe(){
 const stripe=miyagiStripe();if(!stripe)throw Error("stripe_config");
 const result=await fetch("https://api.stripe.com/v1/account",{headers:{Authorization:"Bearer "+process.env.STRIPE_SECRET_KEY},cache:"no-store"});
 if(!result.ok||(await result.json()).id!==miyagiAccount)throw Error("stripe_account");
 return stripe;
}
export async function readyStripe(){
 if(process.env.RIZEHOPE_INDIVIDUAL_CHECKOUT_ENABLED!=="true"||!process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_SECRET||!process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_ENDPOINT_ID)throw Error("release_gate");
 const stripe=await authenticatedStripe();
 const hook=await stripe.webhookEndpoints.retrieve(process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_ENDPOINT_ID);
 if(!hook.livemode||hook.status!=="enabled"||hook.url!==miyagiOrigin+WEBHOOK_PATH||!hook.enabled_events.includes("checkout.session.completed")||!hook.enabled_events.includes("checkout.session.async_payment_succeeded"))throw Error("webhook_gate");
 const price=await stripe.prices.retrieve(PRICE,{expand:["product"]});
 if(!price.livemode||!price.active||price.type!=="one_time"||price.currency!=="jpy"||price.unit_amount!==DEPOSIT||price.tax_behavior!=="inclusive"||typeof price.product==="string"||!("active" in price.product)||!price.product.active||price.product.id!==PRODUCT)throw Error("price_gate");
 return stripe;
}
export function validOpen(s:Stripe.Checkout.Session,p:Player){
 return s.livemode&&s.mode==="payment"&&s.status==="open"&&s.payment_status==="unpaid"&&s.currency==="jpy"&&s.amount_total===DEPOSIT&&s.client_reference_id===p.id&&s.customer_email?.toLowerCase()===p.guardian_email.toLowerCase()&&s.metadata?.event===EVENT&&s.metadata.plan===PLAN&&s.metadata.stage==="deposit"&&s.metadata.registration_ref===p.id&&s.metadata.ledger_version===p.terms_version&&!s.payment_link&&!!s.url&&s.url.startsWith("https://checkout.stripe.com/");
}
export async function readOpen(p:Player){
 if(!priceGate(p)||!p.stripe_deposit_checkout_session_id)return null;
 try{const stripe=await readyStripe();const s=await stripe.checkout.sessions.retrieve(p.stripe_deposit_checkout_session_id);return validOpen(s,p)?s.url:null;}catch{return null;}
}
export async function guardHistoricalDuplicates(stripe:Stripe,p:Player){
 // Review any older paid/open RIZEHOPE payment for this guardian rather than charging twice.
 // Stripe has no email filter on Checkout Sessions. Scan the complete programme-era range;
 // fail closed at a bounded number of pages, including unknown identity for event matches.
 let cursor:string|undefined;
 let recovery:Stripe.Checkout.Session|null=null;
 for(let i=0;i<100;i++){
  const page=await stripe.checkout.sessions.list({limit:100,created:{gte:1794783600},...(cursor?{starting_after:cursor}:{})});
  for(const s of page.data){
   if(s.status!=="open"&&s.payment_status!=="paid")continue;
   const email=s.customer_details?.email??s.customer_email;
   const eventMatches=s.metadata?.event===EVENT||s.metadata?.programme==="rizehope";
   const emailMatches=email?.toLowerCase()===p.guardian_email.toLowerCase();
   if(s.client_reference_id===p.id&&s.metadata?.plan===PLAN&&s.metadata?.ledger_version===p.terms_version){
    if(recovery||!validOpen(s,p))throw Error("prior_checkout_review"); recovery=s;continue;
   }
   if(eventMatches&&(!email||emailMatches))throw Error("prior_checkout_review");
   if(emailMatches){const items=await stripe.checkout.sessions.listLineItems(s.id,{limit:100});if(items.has_more||items.data.some(x=>x.price?.id===PRICE||x.price?.product===PRODUCT))throw Error("prior_checkout_review");}
  }
  if(!page.has_more)return recovery;
  const next=page.data.at(-1)?.id;if(!next||next===cursor)throw Error("incomplete_reconciliation");cursor=next;
 }
 throw Error("incomplete_reconciliation");
}
export async function issueDeposit(id:string){
 const {db}=await ownerDb();
 const {data,error}=await db.from("rizehope_2027_united_players").select(playerFields).eq("id",id).single();
 if(error||!data)throw Error("missing_player");
 const p=data as Player;
 if(!priceGate(p))throw Error("eligibility_gate");
 const {data:team,error:te}=await db.from("rizehope_2027_team_entries").select("category,status").eq("id",p.team_entry_id!).single();
 if(te||team?.category!=="united"||!["approved_pending_deposit","deposit_paid","balance_requested","confirmed"].includes(team.status))throw Error("team_gate");
 const stripe=await readyStripe();
 if(p.stripe_deposit_checkout_session_id){
  const existing=await stripe.checkout.sessions.retrieve(p.stripe_deposit_checkout_session_id);
  if(!validOpen(existing,p))throw Error("existing_session_review");
  return;
 }
 const recovery=await guardHistoricalDuplicates(stripe,p);
 const metadata={event:EVENT,plan:PLAN,stage:"deposit",registration_ref:p.id,ledger_version:p.terms_version!};
 const s=recovery??await stripe.checkout.sessions.create({mode:"payment",locale:"ja",customer_email:p.guardian_email,client_reference_id:p.id,line_items:[{price:PRICE,quantity:1}],payment_method_types:["card"],metadata,payment_intent_data:{metadata},success_url:miyagiOrigin+"/ja/international/rizehope-japan-2027",cancel_url:miyagiOrigin+"/ja/international/rizehope-japan-2027"},{idempotencyKey:"rizehope-united-deposit-"+p.id+"-v1"});
 if(!validOpen(s,p))throw Error("checkout_mismatch");
 const claim=await db.rpc("rizehope_2027_united_claim_checkout",{p_player_id:p.id,p_stage:"deposit",p_session_id:s.id});
 if(claim.error){
  const recheck=await db.from("rizehope_2027_united_players").select("stripe_deposit_checkout_session_id").eq("id",p.id).single();
  if(!recheck.error&&recheck.data?.stripe_deposit_checkout_session_id===s.id)return;
  if(!recheck.error&&recheck.data?.stripe_deposit_checkout_session_id&&recheck.data.stripe_deposit_checkout_session_id!==s.id){try{await stripe.checkout.sessions.expire(s.id);}catch{/* Manual review; do not expose the URL. */}}
  throw Error("claim_review");
 }
}
export async function reconcileSignedDeposit(event:Stripe.Event,stripe:Stripe){
 if(!event.livemode||(event.account&&event.account!==miyagiAccount))throw Error("event_account");
 const snapshot=event.data.object as Stripe.Checkout.Session;
 if(snapshot.metadata?.event!==EVENT||snapshot.metadata.plan!==PLAN||snapshot.metadata.stage!=="deposit")return "ignored";
 if(!["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(event.type))return "ignored";
 const admin=miyagiAdmin();if(!admin)throw Error("database_config");
 const session=await stripe.checkout.sessions.retrieve(snapshot.id);
 if(!session.client_reference_id)throw Error("missing_reference");
 const {data,error}=await admin.from("rizehope_2027_united_players").select(playerFields).eq("id",session.client_reference_id).eq("stripe_deposit_checkout_session_id",session.id).single();
 if(error||!data)throw Error("missing_claim");
 const p=data as Player;
 if(!p.terms_version||!p.terms_accepted_at||!p.team_entry_id||p.deposit_jpy!==DEPOSIT)throw Error("invalid_ledger");
 const intentId=typeof session.payment_intent==="string"?session.payment_intent:session.payment_intent?.id;
 if(!intentId)throw Error("intent_missing");
 const intent=await stripe.paymentIntents.retrieve(intentId,{expand:["latest_charge"]});
 const charge=intent.latest_charge;
 const check=verifyRegistrationReceipt({account:miyagiAccount,event:EVENT,reference:p.id,plan:PLAN,email:p.guardian_email,amount:DEPOSIT,sessionId:session.id,ledgerVersion:p.terms_version},session,intent,charge&&typeof charge!=="string"?charge:null);
 if(!check.ok||session.metadata?.stage!=="deposit"||intent.metadata.stage!=="deposit")throw Error("receipt_review");
 if(p.deposit_paid_at){if(p.stripe_deposit_payment_intent_id!==check.paymentIntentId)throw Error("intent_conflict");return "already_recorded";}
 if(!priceGate(p))throw Error("invalid_state");
 const {error:saveError}=await admin.rpc("rizehope_2027_united_record_verified_payment",{p_player_id:p.id,p_stage:"deposit",p_session_id:session.id,p_payment_intent_id:check.paymentIntentId,p_stripe_event_id:event.id,p_amount_jpy:DEPOSIT,p_currency:"jpy",p_livemode:true});
 if(saveError)throw Error("reconciliation_failed");
 return "deposit_recorded";
}
