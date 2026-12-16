import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import { programmeSsot } from "./programme-ssot";

export const CHIBA_EVENT="backbone_chiba_2027_round1";
export const CHIBA_ACCOUNT="acct_1UGdxZRXDnnSs6XN";
export const CHIBA_PRICE=programmeSsot["backbone-chiba-2027"].fees!.full;
export const CHIBA_CAPACITY=60;
const CHIBA_SUPABASE_ORIGIN = "https://ctngdzzorhzpdxswahzl.supabase.co";
export const CHIBA_TABLE="backbone_chiba_2027_registrations";
export const CHIBA_TERMS=()=>process.env.BACKBONE_CHIBA_2027_TERMS_VERSION||"";
export function chibaAdmin(){
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? CHIBA_SUPABASE_ORIGIN;
  const key=process.env.BACKBONE_CHIBA_2027_SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return null;
  try {
    if (new URL(url).origin !== CHIBA_SUPABASE_ORIGIN) return null;
  } catch {
    return null;
  }
  return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
}
export function chibaStripe(){
  const key=process.env.BACKBONE_CHIBA_2027_STRIPE_SECRET_KEY;
  return key&&/^(sk|rk)_live_/.test(key)?new Stripe(key):null;
}
export function chibaPaymentsEnabled(){
  return process.env.BACKBONE_CHIBA_2027_PAYMENTS_ENABLED==="true"
    &&process.env.BACKBONE_CHIBA_2027_RECONCILED==="true"
    &&process.env.BACKBONE_CHIBA_2027_APPROVED_PRICE==="6600"
    &&process.env.BACKBONE_CHIBA_2027_APPROVED_CAPACITY==="60"
    &&Boolean(CHIBA_TERMS()&&process.env.BACKBONE_CHIBA_2027_IDENTITY_SECRET&&process.env.BACKBONE_CHIBA_2027_STRIPE_WEBHOOK_SECRET&&chibaAdmin()&&chibaStripe())
    &&Date.now()<Date.parse("2027-02-21T09:00:00+09:00");
}
export async function chibaAccountVerified(){
  const secret=process.env.BACKBONE_CHIBA_2027_STRIPE_SECRET_KEY;
  if(!secret)return false;
  try{const r=await fetch("https://api.stripe.com/v1/account",{headers:{Authorization:"Bearer "+secret},cache:"no-store"});if(!r.ok)return false;const a:unknown=await r.json();return typeof a==="object"&&a!==null&&"id" in a&&a.id===CHIBA_ACCOUNT;}catch{return false;}
}

export function chibaInterestOpen(now=Date.now()){return now<Date.parse("2027-02-21T09:00:00+09:00");}
