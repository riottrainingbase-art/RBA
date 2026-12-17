import type Stripe from "stripe";
export const EVENT="rizehope_japan_2027";
export const PLAN="united_individual_deposit";
export const PRICE="price_1UhUMwRXDnnSs6XNOYH1IWup";
export const FORM="263243952545057";
export const PRODUCT="rba_rizehope_2027_united_individual_deposit";
export const TOTAL=24800, DEPOSIT=12400, BALANCE=12400;
export type Player={id:string;team_entry_id:string|null;guardian_email:string;guardian_name:string;region:string;source_form_id:string;source_submission_id:string;source_submitted_at:string;status:string;terms_version:string|null;terms_evidence_reference:string|null;terms_accepted_at:string|null;total_jpy:number|null;deposit_jpy:number|null;balance_jpy:number|null;stripe_deposit_checkout_session_id:string|null;stripe_deposit_payment_intent_id:string|null;deposit_paid_at:string|null};
export const playerFields="id,team_entry_id,guardian_email,guardian_name,region,source_form_id,source_submission_id,source_submitted_at,status,terms_version,terms_evidence_reference,terms_accepted_at,total_jpy,deposit_jpy,balance_jpy,stripe_deposit_checkout_session_id,stripe_deposit_payment_intent_id,deposit_paid_at";

export function priceGate(p:Player){
 return p.source_form_id===FORM&&p.status==="approved_pending_deposit"&&!!p.team_entry_id&&!!p.terms_version&&!!p.terms_accepted_at&&!!p.terms_evidence_reference&&p.total_jpy===TOTAL&&p.deposit_jpy===DEPOSIT&&p.balance_jpy===BALANCE&&!p.deposit_paid_at&&!p.stripe_deposit_payment_intent_id;
}
export function validOpen(s:Stripe.Checkout.Session,p:Player){
 return s.livemode&&s.mode==="payment"&&s.status==="open"&&s.payment_status==="unpaid"&&s.currency==="jpy"&&s.amount_total===DEPOSIT&&s.client_reference_id===p.id&&s.customer_email?.toLowerCase()===p.guardian_email.toLowerCase()&&s.metadata?.event===EVENT&&s.metadata.plan===PLAN&&s.metadata.stage==="deposit"&&s.metadata.registration_ref===p.id&&s.metadata.ledger_version===p.terms_version&&!s.payment_link&&!!s.url&&s.url.startsWith("https://checkout.stripe.com/");
}

// Explicit invalid dedicated credentials fail closed rather than falling back silently.
export function selectRizehopeLiveKey(dedicated:string|undefined,legacy:string|undefined){
 const key=dedicated??legacy;
 return key&&/^(?:rk|sk)_live_\S+$/.test(key)?key:null;
}
