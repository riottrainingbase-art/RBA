import "server-only";
import Stripe from "stripe";
import {isDedicatedRtbAccount} from "./checkout-policy";
export async function rtbStripe(){const accountId=process.env.RTB_STRIPE_ACCOUNT_ID||"",key=process.env.RTB_STRIPE_SECRET_KEY||"";if(!isDedicatedRtbAccount(accountId)||!(/^(sk|rk)_live_/.test(key)))return null;try{const stripe=new Stripe(key,{maxNetworkRetries:1,timeout:7000});const account=await stripe.accounts.retrieve();return account.id===accountId&&account.charges_enabled&&account.details_submitted?{stripe,accountId}:null;}catch{return null;}}
