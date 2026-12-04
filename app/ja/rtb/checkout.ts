import "server-only";
import { isApprovedRtbMerchant, verifiedRtbMonthlyUrl } from "./checkout-policy";
import { rtbMonthlyPlans, type RtbPlan } from "./catalog";
import {rtbDataConfig} from "./data";
type ApprovedTerms={url:string;cancelRule:string;startRule:string};
export function approvedRtbTerms():ApprovedTerms|null{
 const url=process.env.RTB_APPROVED_TERMS_URL||"",cancelRule=process.env.RTB_APPROVED_CANCELLATION_TEXT?.trim()||"",startRule=process.env.RTB_APPROVED_SERVICE_START_TEXT?.trim()||"";
 if(process.env.RTB_TERMS_APPROVED!=="true"||process.env.RTB_CHECKOUT_ENABLED!=="true"||process.env.RTB_WEBHOOK_ENABLED!=="true"||process.env.RTB_WEBHOOK_READY!=="true"||!rtbDataConfig()||!(process.env.RTB_STRIPE_WEBHOOK_SECRET||"").startsWith("whsec_")||!cancelRule||!startRule)return null;
 try{const u=new URL(url);if(u.origin!=="https://riotbasketballacademy.com"||u.pathname!=="/ja/rtb/terms"||u.search||u.hash)return null;}catch{return null;}
 return {url,cancelRule,startRule};
}
async function stripeGet<T>(path:string,key:string):Promise<T>{
 const res=await fetch("https://api.stripe.com/v1/"+path,{headers:{Authorization:"Bearer "+key},cache:"no-store",signal:AbortSignal.timeout(5000)});
 if(!res.ok)throw new Error("RTB payment validation unavailable");
 return await res.json() as T;
}
export async function verifiedRtbCheckout(plan:RtbPlan):Promise<string|null>{
 if(!approvedRtbTerms()||process.env[plan.readyEnv]!=="true")return null;
 const accountId=process.env.RTB_STRIPE_ACCOUNT_ID||"",key=process.env.RTB_STRIPE_SECRET_KEY||"",linkId=process.env[plan.linkEnv]||"",priceId=process.env[plan.priceEnv]||"";
 const prices=rtbMonthlyPlans.map(p=>process.env[p.priceEnv]).filter(Boolean);
 if(prices.length!==new Set(prices).size||!isApprovedRtbMerchant(accountId)||!(/^(sk|rk)_live_/.test(key))||!/^plink_[a-zA-Z0-9]+$/.test(linkId)||!/^price_[a-zA-Z0-9]+$/.test(priceId))return null;
 try{
  const account=await stripeGet<{id:string;charges_enabled:boolean;details_submitted:boolean}>("account",key);
  if(account.id!==accountId||!account.charges_enabled||!account.details_submitted)return null;
  const [link,lineItems]=await Promise.all([stripeGet<Parameters<typeof verifiedRtbMonthlyUrl>[0]>("payment_links/"+linkId,key),stripeGet<{data:Parameters<typeof verifiedRtbMonthlyUrl>[1];has_more:boolean}>("payment_links/"+linkId+"/line_items?limit=2",key)]);
  return verifiedRtbMonthlyUrl(link,lineItems.data,lineItems.has_more,{id:plan.id,amount:plan.amount,priceId});
 }catch{return null;}
}
