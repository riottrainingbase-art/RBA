import { isOverseasEnquiryOpen, overseasRoles, overseasAges } from "./overseas-enquiry.ts";
export const overseasConsentVersion = "overseas-interest-2026-12-05-v1";
export function validateOverseasIntake(value:unknown){
 if(!value||typeof value!=="object"||Array.isArray(value))return null;
 const d=value as Record<string,unknown>;
 const keys=["programme","role","age","count","month","locale","adultConfirmed","alreadyEnquired","consentVersion"];
 if(Object.keys(d).some(k=>!keys.includes(k)))return null;
 if(typeof d.programme!=="string"||!isOverseasEnquiryOpen(d.programme))return null;
 if(!overseasRoles.some(r=>r===d.role)||!overseasAges.some(a=>a===d.age))return null;
 if(typeof d.count!=="number"||!Number.isInteger(d.count)||d.count<1||d.count>100)return null;
 if(typeof d.month!=="string"||(d.month!==""&&!/^20[2-9]\d-(0[1-9]|1[0-2])$/.test(d.month)))return null;
 if(typeof d.locale!=="string"||!["ja","en","zh-tw","ko"].includes(d.locale))return null;
 if(d.adultConfirmed!==true||d.alreadyEnquired!==false||d.consentVersion!==overseasConsentVersion)return null;
 return {programme:d.programme,role:String(d.role),age:String(d.age),count:d.count,month:d.month,locale:d.locale,consentVersion:overseasConsentVersion};
}
// Pure review policy. No payment link, financial operation, or permission grant.
export type OverseasQuoteEvidence={
 programme:string; approved:boolean; host:boolean; dates:boolean; venue:boolean; eligibility:boolean;
 capacity:boolean; supervision:boolean; safeguarding:boolean; emergency:boolean; insurance:boolean;
 travelContract:boolean; writtenTerms:boolean; consent:boolean; existingPaymentsReconciled:boolean;
 quoteVersion:string; totalJpy:number;
};
const quoteReviewProgrammes = new Set<string>(["penang-camp-planning","china-haikou-2027","usa-development-2027"]);
export function reviewOverseasQuote(q:OverseasQuoteEvidence){
 const gates=["approved","host","dates","venue","eligibility","capacity","supervision","safeguarding","emergency","insurance","travelContract","writtenTerms","consent","existingPaymentsReconciled"] as const;
 const missing:string[]=gates.filter(k=>q[k]!==true);
 if(!quoteReviewProgrammes.has(q.programme)||!isOverseasEnquiryOpen(q.programme))missing.push("programme");
 if(!q.quoteVersion?.trim())missing.push("quoteVersion");
 if(!Number.isSafeInteger(q.totalJpy)||q.totalJpy<2||q.totalJpy>10000000)missing.push("totalJpy");
 if(missing.length)return {eligible:false as const,missing};
 const depositJpy=Math.ceil(q.totalJpy/2);
 return {eligible:true as const,totalJpy:q.totalJpy,depositJpy,balanceJpy:q.totalJpy-depositJpy,quoteVersion:q.quoteVersion};
}

/** Internal planning only. Null means unknown, never zero. No third-party travel
 * turnover, customer identities, payment links or booking side effects. */
export type OverseasEconomicsInput = {
 programme:string;
 minimum:number|null; capacity:number|null; plannedPlayers:number|null;
 rbaFeeJpy:number|null; fixedCostsJpy:number|null; staffCostsJpy:number|null;
 staffTravelJpy:number|null; variableCostPerPlayerJpy:number|null; contingencyJpy:number|null;
 receivedSponsorJpy:number|null; verifiedNetRbaReceiptsJpy:number|null;
 paymentFeeBps:number|null; targetMarginBps:number|null;
};
export function reviewOverseasEconomics(input:OverseasEconomicsInput){
 const keys=["minimum","capacity","plannedPlayers","rbaFeeJpy","fixedCostsJpy","staffCostsJpy","staffTravelJpy","variableCostPerPlayerJpy","contingencyJpy","receivedSponsorJpy","verifiedNetRbaReceiptsJpy","paymentFeeBps","targetMarginBps"] as const;
 const missing:string[]=keys.filter(k=>input[k]===null||!Number.isSafeInteger(input[k])||Number(input[k])<0||Number(input[k])>100_000_000);
 if(!quoteReviewProgrammes.has(input.programme)||!isOverseasEnquiryOpen(input.programme))missing.push("programme");
 if(missing.length)return {calculable:false as const,missing};
 const n=Number(input.plannedPlayers),min=Number(input.minimum),cap=Number(input.capacity);
 const price=Number(input.rbaFeeJpy),feeBps=Number(input.paymentFeeBps),targetBps=Number(input.targetMarginBps);
 const fixed=Number(input.fixedCostsJpy)+Number(input.staffCostsJpy)+Number(input.staffTravelJpy)+Number(input.contingencyJpy);
 const variable=Number(input.variableCostPerPlayerJpy),sponsor=Number(input.receivedSponsorJpy),net=Number(input.verifiedNetRbaReceiptsJpy);
 if(min<1||cap<min||cap>100||n<min||n>cap||price<2||feeBps+targetBps>=10000||net>n*price)return {calculable:false as const,missing:["invalid economic assumptions"]};
 const scenario=(players:number)=>{
  const sports=players*price,revenue=sports+sponsor,cost=fixed+players*variable;
  const processing=Math.ceil(sports*feeBps/10000),profit=revenue-cost-processing;
  // Include a one-yen group rounding reserve; never recommend a price below the target due to fee rounding.
  const minimumPrice=Math.max(2,Math.ceil((cost*10000-sponsor*(10000-targetBps)+10000)/(players*(10000-feeBps-targetBps))));
  return {players,rbaServiceRevenueJpy:sports,totalRevenueJpy:revenue,costJpy:cost,processingJpy:processing,profitJpy:profit,
   marginBps:Math.floor(profit/revenue*10000),minimumPriceJpy:minimumPrice,
   depositPerPlayerJpy:Math.ceil(price/2),balancePerPlayerJpy:Math.floor(price/2)};
 };
 const rows=[...new Set([min,n,cap])].map(scenario);
 const planned=scenario(n),unitBps=price*(10000-feeBps)-variable*10000;
 return {calculable:true as const,rows,planned,breakEvenPlayers:unitBps>0?Math.max(0,Math.ceil((fixed-sponsor)*10000/unitBps)):null,
  cashCoverageGapJpy:Math.max(0,planned.costJpy-net-sponsor),
  targetMetAtMinimum:scenario(min).marginBps>=Number(input.targetMarginBps),
  paymentAuthorized:false as const};
}
