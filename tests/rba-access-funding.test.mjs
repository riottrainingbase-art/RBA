import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {ACCESS_STATUS,ACCESS_GATE_IDS,accessReleaseReview,planAccessFunding,reconcileAccessPool} from "../lib/rba-access-funding.mjs";
const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("all evidence is needed for review, and no client code authorizes collections",()=>{
  assert.equal(ACCESS_STATUS,"HOLD");
  assert.deepEqual(accessReleaseReview({}).missing,ACCESS_GATE_IDS);
  const evidence=Object.fromEntries(ACCESS_GATE_IDS.map(id=>[id,{verified:true,reference:"synthetic"}]));
  assert.deepEqual(accessReleaseReview(evidence),{missing:[],reviewReady:true,collectionAuthorized:false,status:"HOLD"});
  evidence["ACCESS-03"].reference=" ";
  assert.equal(accessReleaseReview(evidence).reviewReady,false);
});
const scenario={donorMonths:90,monthlyJpy:1000,majorGiftsJpy:300000,grantJpy:0,processingBps:880,otherCostsJpy:350000};
test("pilot scenario distinguishes donor-months, costs and grant assumptions",()=>{
  assert.deepEqual(planAccessFunding(scenario),{calculable:true,scenarioOnly:true,recurringJpy:90000,grossJpy:390000,estimatedFeesJpy:34320,availableScenarioJpy:5680,authorization:false});
  assert.equal(planAccessFunding({...scenario,grantJpy:null}).calculable,false);
  assert.equal(planAccessFunding({...scenario,processingBps:10001}).calculable,false);
  assert.equal(planAccessFunding({...scenario,donorMonths:0.5}).calculable,false);
  assert.equal(planAccessFunding({...scenario,donorMonths:Number.MAX_SAFE_INTEGER}).calculable,false);
  assert.equal(planAccessFunding({...scenario,grantJpy:100000}).estimatedFeesJpy,34320);
});
const receipt={transactionId:"synthetic-transaction",projectId:"local",currency:"JPY",verified:true,status:"succeeded",gross:10000,refund:1000,fee:300,hold:200};
const expense={costId:"synthetic-cost",projectId:"local",currency:"JPY",approved:true,status:"spent",amount:3000};
const pool={projectId:"local",currency:"JPY",sourceComplete:true,receipts:[receipt],expenses:[expense,{...expense,costId:"reserved",status:"committed",amount:1000}]};
test("restricted pool calculates received, fee, hold, expense and outstanding commitments separately",()=>{
  assert.deepEqual(reconcileAccessPool(pool),{calculable:true,currency:"JPY",projectId:"local",gross:10000,refunds:1000,netReceived:9000,fees:300,holds:200,spent:3000,committed:1000,available:4500,allocationAuthorized:false});
});
test("missing sources, wrong currency/project, pending or unverified funds fail closed",()=>{
  for(const input of [null,{...pool,sourceComplete:false},{...pool,receipts:[{...receipt,currency:"USD"}]},{...pool,receipts:[{...receipt,projectId:"global"}]},{...pool,receipts:[{...receipt,status:"open"}]},{...pool,receipts:[{...receipt,verified:false}]},{...pool,receipts:[{...receipt,refund:null}]},{...pool,expenses:[{...expense,approved:false}]}]){
    const r=reconcileAccessPool(input);assert.equal(r.calculable,false);assert.equal(r.allocationAuthorized,false);assert.equal("available" in r,false);
  }
});
test("duplicate funds, duplicate costs, excessive hold, overspend, and overflow fail closed",()=>{
  for(const input of [{...pool,receipts:[receipt,receipt]},{...pool,expenses:[expense,{...expense,status:"committed"}]},{...pool,receipts:[{...receipt,hold:10000}]},{...pool,expenses:[{...expense,amount:9000}]},{...pool,receipts:[{...receipt,gross:Number.MAX_SAFE_INTEGER},{...receipt,transactionId:"other",gross:Number.MAX_SAFE_INTEGER}]}]){
    assert.equal(reconcileAccessPool(input).calculable,false);
  }
});
test("information block has explicit four-language HOLD, five topics, and no form or payment CTA",()=>{
  const ui=read("components/rba-access-introduction.tsx");
  for(const phrase of ["寄付・支援金の受付は開始していません","Donations and financial contributions are not being accepted","尚未接受捐款","현재 기부금과 지원금을 받지 않습니다","Open the court. Expand the future.","PLAY","GIRLS","LOCAL","GLOBAL","EDUCATION","aria-labelledby"])assert.ok(ui.includes(phrase),phrase);
  for(const forbidden of ["stripe.com","<form","<button","<a ","fetch(","localStorage","/api/"])assert.ok(!ui.includes(forbidden),forbidden);
  const jp=read("app/ja/support/page.tsx"), sponsor=read("components/sponsor-partner-page.tsx");
  assert.ok(jp.includes('<RbaAccessIntroduction locale="ja"/>'));assert.ok(sponsor.includes('<RbaAccessIntroduction locale={locale}/>'));
  for(const phrase of ["11,000","https://buy.stripe.com/cNibJ35678vy0Il64f7EQ1u","https://note.com/rba_official/membership/join"])assert.ok(jp.includes(phrase),phrase);
});
test("market addendum retains operational HOLD and release gates",()=>{
  const doc=read("docs/master-protocol-growth-addendum-2026-12-09.md");
  for(const phrase of ["## R. RBA ACCESS","### R9.","ACCESS-09","現段階の募集・受領・支給・本番公開状態はHOLD","2027年1月15日","GlobalGiving","READYFOR"," donor-month"])assert.ok(doc.includes(phrase),phrase);
});
