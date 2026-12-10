/**
 * RBA ACCESS internal planning/reconciliation prototype. Synthetic inputs only.
 * Never creates a payment, receipt, donor entitlement or release authorization.
 * Integer minor currency units; no FX conversion, no implicit zero.
 */
export const ACCESS_STATUS = "HOLD";
export const ACCESS_GATE_IDS = Object.freeze(Array.from({length:9},(_,i)=>"ACCESS-0"+(i+1)));
export function accessReleaseReview(evidence) {
  const missing=ACCESS_GATE_IDS.filter(id=>evidence?.[id]?.verified!==true ||
    typeof evidence[id]?.reference!=="string" || !evidence[id].reference.trim());
  return {missing,reviewReady:missing.length===0,collectionAuthorized:false,status:ACCESS_STATUS};
}
const amount=x=>Number.isSafeInteger(x)&&x>=0;
const validId=x=>typeof x==="string"&&x.trim().length>0;
const safeSum=xs=>{const n=xs.reduce((a,b)=>a+BigInt(b),0n);return n<=BigInt(Number.MAX_SAFE_INTEGER)?Number(n):null;};
const issue=(issues,code)=>issues.push(code);
export function planAccessFunding(input) {
  const keys=["donorMonths","monthlyJpy","majorGiftsJpy","grantJpy","processingBps","otherCostsJpy"];
  if(!input||keys.some(k=>!amount(input[k]))||input.processingBps>10000)
    return {calculable:false,authorization:false};
  const recurring=BigInt(input.donorMonths)*BigInt(input.monthlyJpy);
  // Fee assumption only on recurring + major gifts; grants handled separately.
  const gifts=recurring+BigInt(input.majorGiftsJpy);
  const fee=(gifts*BigInt(input.processingBps)+9999n)/10000n;
  const gross=gifts+BigInt(input.grantJpy);
  const net=gross-fee-BigInt(input.otherCostsJpy);
  if([recurring,gross,fee,net].some(v=>v>BigInt(Number.MAX_SAFE_INTEGER)||v<BigInt(Number.MIN_SAFE_INTEGER)))
    return {calculable:false,authorization:false};
  return {calculable:true,scenarioOnly:true,recurringJpy:Number(recurring),grossJpy:Number(gross),
    estimatedFeesJpy:Number(fee),availableScenarioJpy:Number(net),authorization:false};
}
/**
 * One restricted project/currency pool. Every receipt must have a unique provider
 * transaction key, verified successful funds, refund and fee figures, and an
 * explicit hold/dispute amount. Spend/commitment costs must be uniquely identified.
 * Cross-project double allocation, provider signatures, bank settlement, evidence
 * and concurrent writes must be checked by a future authoritative server ledger.
 */
export function reconcileAccessPool(input) {
  const {projectId,currency,receipts,expenses,sourceComplete}=input??{};
  const issues=[];
  if(!validId(projectId)||typeof currency!=="string"||!/^[A-Z]{3}$/.test(currency)||
    !Array.isArray(receipts)||!Array.isArray(expenses)||sourceComplete!==true)
    return {calculable:false,issues:["incomplete-source"],allocationAuthorized:false};
  const receiptIds=new Set(), expenseIds=new Set();
  for(const r of receipts){
    if(!r||!validId(r.transactionId)||receiptIds.has(r.transactionId)) {issue(issues,"duplicate-or-missing-transaction");continue;}
    receiptIds.add(r.transactionId);
    if(r.projectId!==projectId||r.currency!==currency||r.verified!==true||r.status!=="succeeded"||
      ![r.gross,r.refund,r.fee,r.hold].every(amount)) {issue(issues,"unverified-or-mismatched-receipt");continue;}
    if(r.refund>r.gross||BigInt(r.fee)+BigInt(r.hold)>BigInt(r.gross)-BigInt(r.refund))issue(issues,"invalid-net");
  }
  for(const e of expenses){
    if(!e||!validId(e.costId)||expenseIds.has(e.costId)) {issue(issues,"duplicate-or-missing-cost");continue;}
    expenseIds.add(e.costId);
    if(e.projectId!==projectId||e.currency!==currency||e.approved!==true||
      !["spent","committed"].includes(e.status)||!amount(e.amount))issue(issues,"unverified-or-mismatched-expense");
  }
  if(issues.length)return {calculable:false,issues:[...new Set(issues)],allocationAuthorized:false};
  const gross=safeSum(receipts.map(r=>r.gross)), refunds=safeSum(receipts.map(r=>r.refund));
  const fees=safeSum(receipts.map(r=>r.fee)), holds=safeSum(receipts.map(r=>r.hold));
  const spent=safeSum(expenses.filter(e=>e.status==="spent").map(e=>e.amount));
  const committed=safeSum(expenses.filter(e=>e.status==="committed").map(e=>e.amount));
  if([gross,refunds,fees,holds,spent,committed].some(x=>x===null))
    return {calculable:false,issues:["unsafe-arithmetic"],allocationAuthorized:false};
  const available=BigInt(gross)-BigInt(refunds)-BigInt(fees)-BigInt(holds)-BigInt(spent)-BigInt(committed);
  if(available<0n)return {calculable:false,issues:["restricted-pool-deficit"],allocationAuthorized:false};
  return {calculable:true,currency,projectId,gross,refunds,netReceived:gross-refunds,fees,holds,spent,committed,
    available:Number(available),allocationAuthorized:false};
}
