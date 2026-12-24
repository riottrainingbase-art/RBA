import "server-only";
import {getAichiPayment} from "./aichi-clinic-payments";
import {miyagiAccount,miyagiAdmin,miyagiOrigin,miyagiStripe} from "./miyagi-united-server";
// Reuse only the already scoped Stripe account and Supabase administrative clients.
export const aichiAccount=miyagiAccount;
export const aichiAdmin=miyagiAdmin;
export const aichiOrigin=miyagiOrigin;
export const aichiStripe=miyagiStripe;

/**
 * The three previously emailed Stripe Payment Links have an independent quota.
 * Do not allow a second reservation channel until all three are inactive,
 * every previously created session is terminal, and every successful legacy
 * payment is represented in the dedicated ledger. Read only; fail closed.
 */
export const aichiLegacyLinkIds=[
 "plink_1UgiyTRXDnnSs6XNHu6R5ry4",
 "plink_1UgiyURXDnnSs6XNe8IoVSOJ",
 "plink_1UgiyVRXDnnSs6XNx5LmR0Uz",
] as const;

export async function aichiLegacyCutoverReady(
 stripe: NonNullable<ReturnType<typeof aichiStripe>>,
 admin: NonNullable<ReturnType<typeof aichiAdmin>>,
):Promise<boolean>{
 try{
  for(const id of aichiLegacyLinkIds){
   const link=await stripe.paymentLinks.retrieve(id);
   if(!link.livemode||link.active)return false;
   for await(const session of stripe.checkout.sessions.list({payment_link:id,limit:100})){
    if(!session.livemode||session.currency!=="jpy")return false;
    if(session.status==="expired"&&session.payment_status==="unpaid")continue;
    if(session.status!=="complete"||session.payment_status!=="paid")return false;
    const intent=typeof session.payment_intent==="string"?session.payment_intent:session.payment_intent?.id;
    if(!intent||!Number.isSafeInteger(session.amount_total)||!session.amount_total)return false;
    const pi=await stripe.paymentIntents.retrieve(intent,{expand:["latest_charge"]});
    const charge=pi.latest_charge;
    if(!pi.livemode||pi.status!=="succeeded"||pi.currency!=="jpy"||pi.amount!==session.amount_total||pi.amount_received!==session.amount_total||!charge||typeof charge==="string"||!charge.livemode||!charge.captured||!charge.paid||charge.status!=="succeeded"||charge.currency!=="jpy"||charge.amount!==session.amount_total||charge.amount_captured!==session.amount_total||charge.amount_refunded!==0||charge.refunded||charge.disputed||(typeof charge.payment_intent==="string"?charge.payment_intent:charge.payment_intent?.id)!==intent)return false;
    const {data,error}=await admin.from("aichi_clinic_applications")
     .select("status,amount,stripe_payment_intent_id")
     .eq("stripe_session_id",session.id).maybeSingle();
    if(error||!data||data.status!=="paid"||data.amount!==session.amount_total||data.stripe_payment_intent_id!==intent)return false;
   }
  }
  return true;
 }catch{return false;}
}

/** Server-rendered pages and checkout must agree about readiness.
 * A configured flag alone is not evidence that legacy links have been retired.
 */
export async function aichiRegistrationReady():Promise<boolean>{
 if(!getAichiPayment("full")?.payable)return false;
 const stripe=aichiStripe(),admin=aichiAdmin();
 if(!stripe||!admin)return false;
 try{
  const response=await fetch("https://api.stripe.com/v1/account",{
   headers:{Authorization:`Bearer ${process.env.STRIPE_SECRET_KEY}`},cache:"no-store",
   signal:AbortSignal.timeout(5000),
  });
  if(!response.ok)return false;
  const account=await response.json() as {id?:string};
  if(account.id!==aichiAccount)return false;
  return await aichiLegacyCutoverReady(stripe,admin);
 }catch{return false;}
}
