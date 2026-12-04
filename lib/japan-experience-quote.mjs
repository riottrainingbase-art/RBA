// Internal, tax-exclusive JPY estimate. No booking or payment side effects.
export const QUOTE_POLICY = Object.freeze({ targetMargin: 0.35, minimumMargin: 0.25, contingency: 0.10 });
const yen = (n, name) => {
  if (!Number.isSafeInteger(n) || n < 0) throw new Error(`Invalid ${name}`);
  return n;
};
const rate = (n, name) => {
  if (!Number.isFinite(n) || n < 0 || n >= 1) throw new Error(`Invalid ${name}`);
  return n;
};
export function estimate(input) {
  const players = yen(input.players, 'players');
  const coaches = yen(input.coaches, 'coaches');
  const companions = yen(input.companions, 'companions');
  const days = yen(input.days, 'days');
  if (!players || !coaches || !days) throw new Error('Players, adult supervision and activity days required');
  const required = ['coaching','venue','staff','interpreting','referees','eventOperations','equipment','admin'];
  const direct = required.reduce((sum, key) => sum + yen(input.sportsCosts?.[key], key), 0);
  if (!direct) throw new Error('Actual cost estimates required');
  const contingency = Math.ceil(direct * QUOTE_POLICY.contingency);
  const cost = direct + contingency;
  const fee = rate(input.paymentFeeRate, 'paymentFeeRate');
  const tax = rate(input.taxRate, 'taxRate');
  const fixed = yen(input.paymentFixedFees, 'paymentFixedFees');
  const denominator = 1 - QUOTE_POLICY.targetMargin - fee * (1 + tax);
  if (denominator <= 0) throw new Error('Unviable fee and margin combination');
  const suggested = Math.ceil((cost + fixed) / denominator / 1000) * 1000;
  const sportsPrice = input.proposedSportsPrice === undefined ? suggested : yen(input.proposedSportsPrice, 'proposedSportsPrice');
  const taxAmount = Math.ceil(sportsPrice * tax);
  const processing = Math.ceil((sportsPrice + taxAmount) * fee) + fixed;
  const grossProfit = sportsPrice - cost - processing;
  const margin = sportsPrice ? grossProfit / sportsPrice : -1;
  const travelReference = ['airfare','lodging','meals','transport','insurance'].reduce((sum,key)=>sum+yen(input.travelReference?.[key],key),0);
  const blocks = [];
  if (margin < QUOTE_POLICY.minimumMargin) blocks.push('MARGIN_BELOW_FLOOR');
  if (!input.costsVerified) blocks.push('UNVERIFIED_COSTS');
  if (!input.sportsScopeVerified) blocks.push('UNVERIFIED_SPORTS_SCOPE');
  if (!input.travelContractSeparate) blocks.push('TRAVEL_CONTRACT_NOT_SEPARATE');
  if (!input.taxVerified) blocks.push('TAX_UNVERIFIED');
  if (!input.safeguardingVerified) blocks.push('SAFEGUARDING_UNVERIFIED');
  return {players, coaches, companions, days, headcount:players+coaches+companions, direct, contingency, cost, suggestedSportsPrice:suggested, sportsPrice, taxAmount, processing, grossProfit, margin, rbaInvoiceTotal:sportsPrice+taxAmount, travelReference, blocks, readyForInternalReview:blocks.length===0, paymentAuthorized:false};
}
