// Pure internal reference checks. No I/O, no live payment or authorization.
// Inputs are verified JPY amounts on a consistent tax basis, never defaults.
export function quote(input) {
  const fail=reason=>({status:"HOLD",reason});
  if(!input||typeof input!=="object")return fail("missing_input");
  const {grossYen,netYen,costYen,feeYen,commissionYen,participants,minParticipants,maxParticipants,stressCostYen}=input;
  const money=[grossYen,netYen,costYen,feeYen,commissionYen,stressCostYen];
  if(!money.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=1e12)||!grossYen||!netYen||netYen>grossYen||stressCostYen<costYen)return fail("unverified_money");
  if(![participants,minParticipants,maxParticipants].every(x=>Number.isSafeInteger(x)&&x>0)||minParticipants>maxParticipants||participants<minParticipants||participants>maxParticipants)return fail("capacity");
  const profit=netYen-costYen-feeYen-commissionYen;
  const stressedProfit=netYen-stressCostYen-feeYen-commissionYen;
  const meetsMinimum=profit*4>=netYen;
  const stressMeetsMinimum=stressedProfit*4>=netYen;
  const directTarget=commissionYen===0&&profit*5>=netYen*2;
  const deposit=Math.ceil(grossYen/2);
  return {status:meetsMinimum&&stressMeetsMinimum?"REVIEW":"HOLD",reason:!meetsMinimum?"margin":!stressMeetsMinimum?"stress_margin":null,profitYen:profit,stressedProfitYen:stressedProfit,marginPct:profit/netYen*100,stressMarginPct:stressedProfit/netYen*100,directTarget,depositYen:deposit,balanceYen:grossYen-deposit};
}

export function review(input) {
  const fail=reason=>({status:"HOLD",reason});
  if(!input||typeof input!=="object")return fail("missing_input");
  const {scope,phase,caseKey,quoteVersion,currentVersion,currency,approval,checks,payment,amountYen,existingContractException,quoteInput}=input;
  if(scope!=="inbound_group"||!["deposit","balance","delivery"].includes(phase))return fail("scope");
  if(![caseKey,quoteVersion,currentVersion].every(x=>typeof x==="string"&&x.trim()===x&&x.length>0&&x.length<=128)||quoteVersion!==currentVersion||currency!=="JPY")return fail("identity_or_version");
  if(existingContractException!==false)return fail("existing_contract_manual_review");
  const required=["adultAuthority","signedScope","taxConfirmed","allCostsConfirmed","capacityConfirmed","venueConfirmed","staffAndBackupConfirmed","safeguardingConfirmed","insuranceConfirmed","refundTermsConfirmed","travelSeparated","cashCoverageConfirmed","sourceReconciled"];
  if(!checks||required.some(k=>checks[k]!==true))return fail("missing_evidence");
  if(!approval||approval.caseKey!==caseKey||approval.quoteVersion!==quoteVersion||approval.phase!==phase||approval.approved!==true)return fail("approval");
  const model=quote(quoteInput);
  if(model.status!=="REVIEW")return fail(model.reason||"quote");
  if(!payment||payment.reconciled!==true||payment.caseKey!==caseKey||payment.quoteVersion!==quoteVersion||payment.currency!==currency||payment.refundOrDispute!==false||payment.otherRouteUnresolved!==false||payment.pendingOrUnknown!==false)return fail("payment_unreconciled");
  if(![payment.depositCapturedYen,payment.balanceCapturedYen].every(x=>Number.isSafeInteger(x)&&x>=0)||payment.depositCapturedYen>model.depositYen||payment.balanceCapturedYen>model.balanceYen)return fail("payment_mismatch");
  if(phase==="deposit"&&(amountYen!==model.depositYen||payment.depositCapturedYen!==0||payment.balanceCapturedYen!==0||payment.depositRequestExists!==false))return fail("deposit_duplicate_or_mismatch");
  if(phase==="balance"&&(amountYen!==model.balanceYen||amountYen===0||payment.depositCapturedYen!==model.depositYen||payment.balanceCapturedYen!==0||payment.balanceRequestExists!==false))return fail("balance_duplicate_or_mismatch");
  if(phase==="delivery"&&(amountYen!==0||payment.depositCapturedYen!==model.depositYen||payment.balanceCapturedYen!==model.balanceYen||checks.bookingApproved!==true||checks.bookingConfirmed!==true||checks.finalSafetyConfirmed!==true))return fail("delivery_not_confirmed");
  return {status:"REVIEW",reason:null,phase,amountYen,notice:"Manual review only; not permission to charge, book, or deliver."};
}
