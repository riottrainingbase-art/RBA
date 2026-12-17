/** Planning only: no booking, payment, travel quotation or approval is issued here. */
export type AccommodationInputs = {
  people: number; nights: number; supplierPerNight: number; customerPerNight: number;
  travelCompanyFeePerNight: number; contractedRbaRewardPerNight: number;
  staffCost: number; contingency: number; otherCosts: number;
  seller: "travel-company" | "rba" | "direct-supplier";
  legalApproved: boolean; contractApproved: boolean; quoteConfirmed: boolean;
  safetyApproved: boolean; representativeApproved: boolean;
};
export function calculateAccommodation(x: AccommodationInputs) {
  const numbers = [x.people,x.nights,x.supplierPerNight,x.customerPerNight,x.travelCompanyFeePerNight,x.contractedRbaRewardPerNight,x.staffCost,x.contingency,x.otherCosts];
  if (numbers.some(n => !Number.isSafeInteger(n) || n < 0) || x.people < 1 || x.people > 1000 || x.nights < 1 || x.nights > 30) throw new RangeError("Invalid accommodation inputs");
  const personNights=x.people*x.nights;
  const grossCustomerBudget=personNights*x.customerPerNight;
  const supplierCost=personNights*x.supplierPerNight;
  const travelCompanyFee=personNights*x.travelCompanyFeePerNight;
  const illustrativeSpread=grossCustomerBudget-supplierCost-travelCompanyFee;
  // Third-party turnover is never RBA revenue. Reward requires a verified contract.
  const proposedRbaRevenue=x.seller==="rba"?grossCustomerBudget:x.contractedRbaRewardPerNight*personNights;
  const directCosts=x.staffCost+x.contingency+x.otherCosts+(x.seller==="rba"?supplierCost+travelCompanyFee:0);
  const projectedRbaProfit=proposedRbaRevenue-directCosts;
  const gateReady=x.legalApproved&&x.contractApproved&&x.quoteConfirmed&&x.safetyApproved&&x.representativeApproved&&proposedRbaRevenue>0&&projectedRbaProfit>0;
  return {personNights,grossCustomerBudget,supplierCost,travelCompanyFee,illustrativeSpread,proposedRbaRevenue,directCosts,projectedRbaProfit,gateReady,chargeEnabled:false as const, bookingEnabled:false as const};
}

export function estimateGuestBudget(people:number,nights:number,budgetPerNight:number) {
  if (![people,nights,budgetPerNight].every(Number.isSafeInteger)||people<1||people>1000||nights<1||nights>30||budgetPerNight<0||budgetPerNight>100000) return null;
  return {personNights:people*nights,total:people*nights*budgetPerNight};
}
