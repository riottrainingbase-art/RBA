/** Internal planning only. Never a sale, entitlement, payment or staffing approval.
 * Use explicit zero only when verified or deliberately assumed. All other values are null.
 * Gross JPY amounts include tax; contribution is before tax allocation and is not accounting profit.
 */
export type DevelopmentForecast = {
  openingMembers:number|null; monthlyNew:number|null; churnBps:number|null;
  monthlyFeeJpy:number|null; paymentFeeBps:number|null; monthlyFixedJpy:number|null;
  variableCostPerMemberJpy:number|null; supportUseBps:number|null;
  requestsPerUser:number|null; minutesPerRequest:number|null;
  monthlyPreparationMinutes:number|null; monthlyAvailableMinutes:number|null;
};
const safeCount=(x:unknown):x is number=>typeof x==="number"&&Number.isSafeInteger(x)&&x>=0&&x<=1_000_000;
const safeBps=(x:unknown):x is number=>safeCount(x)&&x<=10000;
const ceilBpsProduct=(...values:number[])=>Number((values.reduce((a,b)=>a*BigInt(b),BigInt(1))+BigInt(9999))/BigInt(10000));
export function forecastDevelopment(input:DevelopmentForecast){
  const required=["openingMembers","monthlyNew","churnBps","monthlyFeeJpy","paymentFeeBps","monthlyFixedJpy","variableCostPerMemberJpy","supportUseBps","requestsPerUser","minutesPerRequest","monthlyPreparationMinutes","monthlyAvailableMinutes"] as const;
  const missing=required.filter(k=>!safeCount(input[k]));
  if(missing.length)return {calculable:false as const,missing};
  if(!safeBps(input.churnBps)||!safeBps(input.paymentFeeBps)||!safeBps(input.supportUseBps)||Number(input.monthlyFeeJpy)<1)return {calculable:false as const,missing:["invalid assumptions"]};
  let members=Number(input.openingMembers);
  const months=Array.from({length:12},(_,i)=>{
    const lost=Math.min(members,Math.round(members*Number(input.churnBps)/10000));
    members=members-lost+Number(input.monthlyNew);
    const gross=members*Number(input.monthlyFeeJpy);
    const fees=ceilBpsProduct(gross,Number(input.paymentFeeBps));
    const cost=Number(input.monthlyFixedJpy)+members*Number(input.variableCostPerMemberJpy);
    const supportMinutes=ceilBpsProduct(members,Number(input.supportUseBps),Number(input.requestsPerUser),Number(input.minutesPerRequest))+Number(input.monthlyPreparationMinutes);
    return {month:i+1,members,lost,grossJpy:gross,processingJpy:fees,costJpy:cost,contributionBeforeTaxAllocationJpy:gross-fees-cost,supportMinutes,capacityOk:supportMinutes<=Number(input.monthlyAvailableMinutes)};
  });
  if(months.some(m=>Object.values(m).some(v=>typeof v==="number"&&!Number.isSafeInteger(v))))return {calculable:false as const,missing:["unsafe arithmetic"]};
  const annualGrossJpy=months.reduce((a,m)=>a+m.grossJpy,0);
  if(!Number.isSafeInteger(annualGrossJpy))return {calculable:false as const,missing:["unsafe arithmetic"]};
  return {calculable:true as const,months,annualGrossJpy,capacityOk:months.every(m=>m.capacityOk),commercialAuthorization:false as const};
}
/** Counts must describe the same eligible cohort, period and unique adult account/contract.
 * Unknown, zero denominator, or impossible counts do not produce a percentage. */
export function cohortRate(numerator:number|null,denominator:number|null){
  if(!safeCount(numerator)||!safeCount(denominator)||denominator===0||numerator>denominator)return null;
  return Math.floor(numerator*10000/denominator);
}
