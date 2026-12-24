/** Pure, fail-closed verification for a live one-time registration payment.
 * Account and webhook signature must be independently verified by the caller.
 * A successful result is receipt evidence, never eligibility or a seat release.
 */
export type RegistrationExpected = {
  account: string; event: string; reference: string; plan: string; email: string;
  amount: number; sessionId: string; ledgerVersion: string;
  paymentLink?: string;
  metadataScheme?: "saga-v2"|"backbone-full"|"aichi-native"|"miyagi-legacy";
};
type Metadata = Record<string, string> | null;
type Id = string | {id: string} | null;
type Session = {id:string; livemode:boolean; mode:string|null; currency:string|null;
  status:string|null; payment_status:string; amount_total:number|null;
  client_reference_id:string|null; customer_details:{email:string|null}|null;
  metadata:Metadata; payment_intent:Id; payment_link:Id};
type Intent = {id:string; livemode:boolean; status:string; currency:string; amount:number;
  amount_received:number; metadata:Metadata; latest_charge:Id};
type Charge = {id:string; livemode:boolean; status:string; currency:string; amount:number;
  amount_captured:number; amount_refunded:number; paid:boolean; captured:boolean;
  refunded:boolean; disputed:boolean; payment_intent:Id};
const id=(value:Id|undefined)=>typeof value==="string"?value:value?.id;
const metaMatches=(m:Metadata,e:RegistrationExpected)=>!!m&&m.event===e.event&&
  (e.metadataScheme==="backbone-full"?
    m.registration_id===e.reference&&m.payment_stage===e.plan&&m.terms_version===e.ledgerVersion:
    e.metadataScheme==="aichi-native"||e.metadataScheme==="miyagi-legacy"?
      m.registration_ref===e.reference&&(e.metadataScheme==="aichi-native"?m.plan:m.programme)===e.plan&&m.terms_version===e.ledgerVersion:
      m.registration_ref===e.reference&&m.plan===e.plan&&m.ledger_version===e.ledgerVersion);
export function verifyRegistrationReceipt(e:RegistrationExpected,s:Session,i:Intent,c:Charge|null) {
  if(e.account!=="acct_1UGdxZRXDnnSs6XN"||!e.reference||!e.event||!e.plan||!e.email||
     !e.sessionId||!e.ledgerVersion||!Number.isSafeInteger(e.amount)||e.amount<=0)
    return {ok:false,reason:"invalid_expected"} as const;
  if(s.status!=="complete"||s.payment_status!=="paid")return {ok:false,reason:"not_paid"} as const;
  if(!s.livemode||s.mode!=="payment"||s.id!==e.sessionId||s.currency!=="jpy"||
    s.amount_total!==e.amount||s.client_reference_id!==e.reference||
    s.customer_details?.email?.toLowerCase()!==e.email.toLowerCase()||
    !metaMatches(s.metadata,e)||!id(s.payment_intent)||id(s.payment_intent)!==i.id||
    (e.paymentLink?id(s.payment_link)!==e.paymentLink:id(s.payment_link)!=null))
    return {ok:false,reason:"session_mismatch"} as const;
  if(!i.livemode||i.status!=="succeeded"||i.currency!=="jpy"||i.amount!==e.amount||
    i.amount_received!==e.amount||!metaMatches(i.metadata,e))return {ok:false,reason:"intent_mismatch"} as const;
  if(!c||!c.id||id(i.latest_charge)!==c.id||id(c.payment_intent)!==i.id||!c.livemode||
    !c.paid||!c.captured||c.status!=="succeeded"||c.currency!=="jpy"||
    c.amount!==e.amount||c.amount_captured!==e.amount)return {ok:false,reason:"charge_mismatch"} as const;
  if(typeof c.refunded!=="boolean"||typeof c.disputed!=="boolean"||!Number.isSafeInteger(c.amount_refunded)||c.amount_refunded<0||c.amount_refunded>e.amount||c.refunded!==(c.amount_refunded===e.amount))return {ok:false,reason:"charge_mismatch"} as const;
  if(c.refunded||c.amount_refunded!==0||c.disputed)
    return {ok:false,reason:"refund_or_dispute"} as const;
  return {ok:true,sessionId:s.id,paymentIntentId:i.id,chargeId:c.id,amount:e.amount} as const;
}

/** Never derive confirmation from receipt alone, or turn an unknown into unpaid. */
export type RegistrationProgressEvidence = {
  sourceComplete:boolean; applicationVerified:boolean; existingReceipt:"unknown"|"none"|"matched"|"exception";
  consentVerified:boolean; eligibilityVerified:boolean; capacityVerified:boolean; termsVerified:boolean;
  priceAndRouteVerified:boolean; approvalRequired:boolean; approvalVerified:boolean;
  notice:"unknown"|"none"|"draft"|"sent"; stage:"full"|"deposit"|"balance";
  totalReceivedVerified:boolean; cancelled:boolean; expiredDeadlineVerified:boolean;
};
export function registrationProgress(e:RegistrationProgressEvidence){
  if(!e.sourceComplete||e.existingReceipt==="unknown"||e.notice==="unknown")return "unknown";
  if(e.existingReceipt==="exception")return "payment_exception";
  if(e.cancelled)return "cancelled_review";
  const cleared=e.applicationVerified&&e.consentVerified&&e.eligibilityVerified&&
    e.capacityVerified&&e.termsVerified&&(!e.approvalRequired||e.approvalVerified);
  if(e.existingReceipt==="matched")return cleared&&e.totalReceivedVerified&&e.stage!=="deposit"?
    "confirmation_eligible":"receipt_matched_confirmation_pending";
  if(e.expiredDeadlineVerified)return "deadline_expired";
  if(!cleared||!e.priceAndRouteVerified)return "conditions_pending";
  if(e.notice==="sent")return "notice_sent_payment_pending";
  if(e.notice==="draft")return "notice_approval_pending";
  return "notice_eligible";
}
