import {test} from "node:test";
import assert from "node:assert/strict";
import {leaguePaymentInvitation,leagueStripePrice,leagueReceiptMatches} from "../lib/chiba-league-payment-policy.ts";
import {chibaDevelopmentLeague as league} from "../lib/chiba-development-league.ts";

const now=Date.parse("2026-12-05T12:00:00+09:00");
const approval={submissionId:"1234567890123456",teamCategoryKey:"team-a-u10",slot:"U10-boys",approved:true,termsConfirmed:true,status:"reserved"};
test("one approved team category produces a fixed 3000 JPY single-completion payment invitation",()=>{
  const params=leaguePaymentInvitation(approval,[approval],now);
  assert.equal(league.teamFee,3000);
  assert.deepEqual(params.line_items,[{price:leagueStripePrice,quantity:1}]);
  assert.equal(params.restrictions.completed_sessions.limit,1);
  assert.equal(params.automatic_tax.enabled,false);
  assert.equal(params.metadata.submission_id,approval.submissionId);
  assert.deepEqual(params.payment_intent_data.metadata,params.metadata);
});
test("unapproved, unsettled, duplicate or oversubscribed teams cannot receive a payment invitation",()=>{
  for(const row of [{...approval,approved:false},{...approval,termsConfirmed:false},{...approval,status:"paid"},{...approval,status:"issued"}])assert.equal(leaguePaymentInvitation(row,[row],now),null);
  assert.equal(leaguePaymentInvitation(approval,[],now),null);
  assert.equal(leaguePaymentInvitation(approval,[approval,{...approval,submissionId:"1234567890123457"}],now),null);
  const others=[1,2,3].map(i=>({...approval,submissionId:`123456789012346${i}`,teamCategoryKey:`team-${i}-u10`,status:"review"}));
  assert.equal(leaguePaymentInvitation(approval,[approval,...others],now),null);
  assert.equal(leaguePaymentInvitation(approval,[approval],Date.parse(league.start)),null);
});
test("payment confirmation requires matching paid session, succeeded intent and current non-refunded charge",()=>{
  const meta={programme_id:league.id,submission_id:approval.submissionId,allocated_slot:approval.slot};
  const issued={...approval,status:"issued"};
  const session={payment_link:"plink_mock",payment_intent:"pi_mock",livemode:true,mode:"payment",status:"complete",payment_status:"paid",currency:"jpy",amount_total:3000,metadata:meta};
  const intent={id:"pi_mock",livemode:true,status:"succeeded",currency:"jpy",amount_received:3000,metadata:meta,latest_charge:{paid:true,refunded:false,amount_refunded:0,disputed:false}};
  assert.equal(leagueReceiptMatches(issued,"plink_mock",session,intent),true);
  for(const invalid of [{...session,payment_status:"unpaid"},{...session,livemode:false},{...session,amount_total:6000},{...session,payment_link:"plink_other"}])assert.equal(leagueReceiptMatches(issued,"plink_mock",invalid,intent),false);
  assert.equal(leagueReceiptMatches(issued,"plink_mock",session,{...intent,latest_charge:{...intent.latest_charge,amount_refunded:100}}),false);
  assert.equal(leagueReceiptMatches(issued,"plink_mock",session,{...intent,latest_charge:{...intent.latest_charge,disputed:true}}),false);
});
