// Operator approved the RBA merchant for RTB. Keep catalog and contracts isolated.
type PaymentLink = {active?:boolean;livemode?:boolean;url?:string;metadata?:Record<string,string>;consent_collection?:{terms_of_service?:string};automatic_tax?:{enabled?:boolean};allow_promotion_codes?:boolean;subscription_data?:{trial_period_days?:number|null;trial_settings?:{end_behavior?:{missing_payment_method?:string;billing_cycle_anchor?:string}}|null};application_fee_amount?:number|null;application_fee_percent?:number|null;on_behalf_of?:unknown;transfer_data?:unknown};
// Stripe always materialises subscription_data.trial_settings with its factory
// default ({end_behavior:{missing_payment_method:"create_invoice"}}) on
// subscription payment links, and the update API cannot remove it. Only that
// exact default is benign: any other trial configuration must keep failing
// closed, exactly like a trial_period_days setting does.
export function isStripeDefaultTrialSettings(value:unknown):boolean{
 if(value===undefined||value===null)return true;
 if(typeof value!=="object"||Array.isArray(value))return false;
 const keys=Object.keys(value);if(keys.length!==1||keys[0]!=="end_behavior")return false;
 const end=(value as {end_behavior?:unknown}).end_behavior;
 if(!end||typeof end!=="object"||Array.isArray(end))return false;
 const endKeys=Object.keys(end);return endKeys.length===1&&endKeys[0]==="missing_payment_method"&&(end as {missing_payment_method?:unknown}).missing_payment_method==="create_invoice";
}
type LineItem = {quantity?:number;adjustable_quantity?:{enabled?:boolean}|null;price?:{id?:string;metadata?:Record<string,string>;active?:boolean;livemode?:boolean;currency?:string;tax_behavior?:string;unit_amount?:number;type?:string;billing_scheme?:string;recurring?:{interval?:string;interval_count?:number;usage_type?:string;trial_period_days?:number|null}|null}};
export const RTB_APPROVED_MERCHANT="acct_1UGdxZRXDnnSs6XN";
export function isApprovedRtbMerchant(accountId:string){return accountId===RTB_APPROVED_MERCHANT;}
export function verifiedRtbMonthlyUrl(link:PaymentLink,items:LineItem[],hasMore:boolean,expected:{id:string;amount:number;priceId:string}):string|null{
 if(!link.active||link.livemode!==true||link.metadata?.business_unit!=="RTB"||link.metadata?.rtb_plan!==expected.id||link.consent_collection?.terms_of_service!=="required"||link.automatic_tax?.enabled!==false||link.allow_promotion_codes!==false||link.subscription_data?.trial_period_days||!isStripeDefaultTrialSettings(link.subscription_data?.trial_settings)||link.application_fee_amount||link.application_fee_percent||link.on_behalf_of||link.transfer_data||hasMore||items.length!==1)return null;
 const item=items[0],price=item.price;
 if(item.quantity!==1||item.adjustable_quantity?.enabled||!price||price.id!==expected.priceId||price.metadata?.business_unit!=="RTB"||price.metadata?.rtb_plan!==expected.id||price.active!==true||price.livemode!==true||price.currency!=="jpy"||price.tax_behavior!=="inclusive"||price.unit_amount!==expected.amount||price.type!=="recurring"||price.billing_scheme!=="per_unit"||price.recurring?.interval!=="month"||price.recurring.interval_count!==1||price.recurring.usage_type!=="licensed"||price.recurring.trial_period_days)return null;
 try{const url=new URL(link.url||"");return url.protocol==="https:"&&url.hostname==="buy.stripe.com"&&!url.username&&!url.password&&!url.port&&url.pathname.length>1&&!url.search&&!url.hash?url.toString():null;}catch{return null;}
}
