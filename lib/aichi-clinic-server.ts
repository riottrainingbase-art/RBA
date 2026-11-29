import "server-only";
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
    if(!intent)return false;
    const {data,error}=await admin.from("aichi_clinic_applications")
     .select("status,amount,stripe_payment_intent_id")
     .eq("stripe_session_id",session.id).maybeSingle();
    if(error||!data||data.status!=="paid"||data.amount!==session.amount_total||data.stripe_payment_intent_id!==intent)return false;
   }
  }
  return true;
 }catch{return false;}
}
