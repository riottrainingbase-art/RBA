import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {reconcile,canonicalEvent,metadataEvent} from "../lib/command-center.ts";
import {countFormRows,costCoverage,budgetProfit,formSources,sourceStates} from "../lib/command-center-operations.ts";
const payment=(overrides={})=>({session:"cs_1",intent:"pi_1",charge:"ch_1",event:"okinawa_camp_2026",intentEvent:null,currency:"jpy",amount:1000,received:1000,captured:1000,refunded:0,paid:true,valid:true,disputed:false,...overrides});
test("legacy aliases collapse but currencies do not",()=>{
 const r=reconcile([payment(),payment({session:"cs_2",intent:"pi_2",charge:"ch_2",event:"okinawa_20261222",currency:"usd",amount:36000,received:36000,captured:36000})],[],new Set());
 assert.equal(r.groups.length,2);assert.equal(r.groups[0].gross,1000);assert.equal(r.groups[1].gross,36000);
});
test("duplicate intent quarantined, not counted twice",()=>{const r=reconcile([payment(),payment({session:"cs_2"})],[],new Set());assert.equal(r.groups.length,0);assert.equal(r.anomalies.duplicate_intent,1);});
test("refund separate and disputes separate",()=>{const g=reconcile([payment({refunded:100,disputed:true})],[],new Set()).groups[0];assert.equal(g.net,900);assert.equal(g.refund,100);assert.equal(g.disputed,1);});
test("matching both IDs and paid state required",()=>{const ref={source:"db",event:"okinawa-camp-2026",session:"cs_1",intent:"pi_1",paid:true};assert.equal(reconcile([payment()],[ref],new Set(["okinawa-camp-2026"])).groups[0].dbIdMatched,1);assert.equal(reconcile([payment()],[{...ref,intent:null}],new Set(["okinawa-camp-2026"])).groups[0].unmatched,1);});
test("unavailable DB does not become unmatched zero",()=>assert.equal(reconcile([payment()],[],new Set()).groups[0].dbUnknown,1));
test("invalid capture and event conflict excluded",()=>{assert.equal(reconcile([payment({captured:999})],[],new Set()).groups.length,0);assert.equal(reconcile([payment({intentEvent:"shizugawa_camp_2027"})],[],new Set()).groups.length,0);});
test("complete unpaid and unidentified event excluded",()=>{assert.equal(reconcile([payment({paid:false})],[],new Set()).groups.length,0);assert.equal(reconcile([payment({event:null})],[],new Set()).groups.length,0);});

test("current backbone and league keys resolve, ambiguous events do not",()=>{assert.equal(canonicalEvent("backbone_chiba_2027_round1"),"backbone-chiba-2027");assert.equal(canonicalEvent(metadataEvent({programme_id:"chiba-development-league-2027-01-24"})),"chiba-league-2027");assert.equal(canonicalEvent(metadataEvent({event:"rba_miyagi_united_2027",programme:"shizugawa"})),"shizugawa-2027");assert.equal(canonicalEvent(metadataEvent({event:"rba_miyagi_united_2027",programme:"rizehope"})),null);});
test("different verified aliases of same event are not conflicts",()=>assert.equal(reconcile([payment({intentEvent:"okinawa_20261222"})],[],new Set()).groups[0].count,1));
test("form counts isolate non-active rows, reject duplicates and wrong forms",()=>{const a={id:"100",form_id:"1",status:"ACTIVE"};assert.deepEqual(countFormRows("1",[a,{id:"101",form_id:"1",status:"DELETED"}]),{active:1,other:1});assert.throws(()=>countFormRows("1",[a,a]));assert.throws(()=>countFormRows("2",[a]));assert.throws(()=>countFormRows("1",[{...a,status:null}]));});
test("form catalog unique IDs and separate interest/condition",()=>{assert.equal(new Set(formSources.map(f=>f.id)).size,formSources.length);assert.equal(formSources.find(f=>f.id==="263243952545057").kind,"interest");assert.equal(formSources.find(f=>f.id==="263343705170048").kind,"planning");});
test("unknown costs are never zero profit",()=>{assert.equal(costCoverage(null),"未確認");assert.equal(costCoverage(0),"明細未登録");assert.equal(budgetProfit(1000,null),null);assert.equal(budgetProfit(1000,200),800);assert.equal(budgetProfit(-1,200),null);});
test("status counts not assumed to be verified payment",()=>assert.deepEqual(sourceStates([{status:"paid"},{status:"reviewing"},{status:"paid"},{}],"status"),{paid:2,reviewing:1,unknown:1}));

test("command center checks scoped identity before reading either dashboard",()=>{const page=fs.readFileSync(new URL("../app/ja/my-homecourt/app/command-center/page.tsx",import.meta.url),"utf8");const travel=fs.readFileSync(new URL("../app/ja/my-homecourt/app/command-center/travel/page.tsx",import.meta.url),"utf8");const auth=fs.readFileSync(new URL("../lib/command-center-owner.ts",import.meta.url),"utf8");const server=fs.readFileSync(new URL("../lib/command-center-server.ts",import.meta.url),"utf8");assert.ok(page.indexOf("await requireCommandCenterOwner(")<page.indexOf("await loadCommandCenter()"));assert.ok(travel.indexOf("await requireCommandCenterOwner(")<travel.indexOf("const report=await readClinicTravel"));assert.ok(auth.indexOf("if(!commandCenterConfigReady(config))notFound()")<auth.indexOf("await createClient()"));assert.ok(auth.includes("supabase.auth.getUser()"));assert.ok(auth.includes("if(!isCommandCenterOwner(config,user))notFound()"));assert.ok(auth.includes("if(profileError||!commandCenterOwnerProfile(profile?.role))notFound()"));assert.ok(server.includes('if(process.env.RBA_COMMAND_CENTER_ENABLED!=="true")throw Error("command_center_disabled")'));});


test("Shinjo current hosted links map exactly; legacy Yamagata does not",()=>{assert.equal(canonicalEvent("shinjo-2027-02-14"),"shinjo-2027");assert.equal(canonicalEvent("yamagata_2026"),null);const g=reconcile([payment({event:"shinjo-2027-02-14",intentEvent:"shinjo-2027-02-14",amount:3850,received:3850,captured:3850})],[],new Set()).groups[0];assert.equal(g.event,"shinjo-2027");assert.equal(g.dbUnknownNet,3850);});
test("net reconciliation buckets conserve received funds, dispute is a subset",()=>{const refs=[{source:"db",event:"okinawa-camp-2026",session:"cs_1",intent:"pi_1",paid:true}];const r=reconcile([payment({refunded:100}),payment({session:"cs_2",intent:"pi_2",charge:"ch_2",amount:2000,received:2000,captured:2000,refunded:300,disputed:true}),payment({session:"cs_3",intent:"pi_3",charge:"ch_3",event:"shinjo-2027-02-14",amount:3850,received:3850,captured:3850})],refs,new Set(["okinawa-camp-2026"]));for(const g of r.groups)assert.equal(g.dbMatchedNet+g.unmatchedNet+g.dbUnknownNet,g.net);const g=r.groups.find(g=>g.event==="okinawa-camp-2026");assert.equal(g.dbMatchedNet,900);assert.equal(g.unmatchedNet,1700);assert.equal(g.disputedNet,1700);assert.equal(g.net,2600);});

import {inspectHostedLink,aggregateHostedLinks} from "../lib/command-center-payment-gates.ts";
const link=(x={})=>({event:"rizehope_japan_2027",plan:"",form:"263223566035050",audience:"domestic_u12_team",stage:"deposit",tier:"",active:true,live:true,limit:10,count:2,required:["applicationref","teamname","termsack"],amount:33000,currency:"jpy",quantity:1,oneTime:true,taxInclusive:true,complete:true,...x});
test("domestic mandatory application number and inclusive price verified, separate special quotes",()=>{assert.deepEqual(inspectHostedLink(link(),Date.now()).issues,[]);assert.ok(inspectHostedLink(link({required:["teamname","termsack"]}),Date.now()).issues.includes("受付番号・同意必須欄不一致"));assert.equal(inspectHostedLink(link({form:"other",amount:23100,limit:1}),Date.now()).group,"RIZEHOPE・別途個別条件");assert.ok(inspectHostedLink(link({taxInclusive:false}),Date.now()).issues.length);});
test("disabled old individual route preserved, unknown amounts and quotas never zero",()=>{assert.deepEqual(inspectHostedLink(link({audience:"united_individual",active:false}),Date.now()).issues,[]);assert.ok(inspectHostedLink(link({audience:"united_individual"}),Date.now()).issues.length);const g=aggregateHostedLinks([link(),link({complete:false,limit:null,count:null})],Date.now())[0];assert.equal(g.limit,null);assert.equal(g.completed,null);assert.equal(g.issues["明細未取得"],1);assert.doesNotMatch(JSON.stringify(g),/applicationref|263223566035050/);});
test("Shinjo and Backbone require correct price and distinct ID fields",()=>{const s=link({event:"shinjo-2027-02-14",plan:"am",amount:3850,limit:1,count:0,required:["applicationref","playername","guardianconsent"]});assert.deepEqual(inspectHostedLink(s,Date.now()).issues,[]);assert.ok(inspectHostedLink({...s,event:"backbone_chiba_2027_round1",amount:6600,limit:60},Date.now()).issues.includes("千葉必須欄不一致"));});
test("Saga and Aichi early expiry is not a new price authorization",()=>{const t=Date.parse("2027-02-02T00:00:00+09:00");assert.ok(inspectHostedLink(link({event:"rba_aichi_clinic_2027",tier:"early",plan:"full",amount:11000,limit:30,required:["guardian","player","grade"]}),t).issues.includes("早割期限経過後の有効リンク"));assert.ok(inspectHostedLink(link({event:"rba_saga_fukuoka_winter_2026",plan:"pm",amount:4500,limit:1,count:0,required:["applicationref","playername","applicationconsent"]}),t).issues.includes("早割専用経路の期限確認"));});

import {commandCenterConfigReady,isCommandCenterOwner,commandCenterOwnerProfile} from "../lib/command-center-owner-policy.ts";
test("only the explicitly configured verified owner may read; no global admin escalation",()=>{const id="00000000-0000-4000-8000-000000000001";const c={enabled:"true",ownerId:id,ownerEmail:"owner@example.invalid",projectUrl:"https://ctngdzzorhzpdxswahzl.supabase.co",publishableKey:"synthetic"};const u={id,email:"owner@example.invalid",email_confirmed_at:"2026-12-13T00:00:00Z"};assert.equal(isCommandCenterOwner(c,u),true);assert.equal(isCommandCenterOwner(c,{...u,id:"00000000-0000-4000-8000-000000000002"}),false);assert.equal(isCommandCenterOwner(c,{...u,email:"other@example.invalid"}),false);assert.equal(isCommandCenterOwner(c,{...u,email_confirmed_at:null}),false);assert.equal(isCommandCenterOwner(c,null),false);assert.equal(isCommandCenterOwner({...c,enabled:"false"},u),false);assert.equal(commandCenterConfigReady({...c,projectUrl:"https://other.supabase.co"}),false);assert.equal(commandCenterConfigReady({...c,publishableKey:undefined}),false);assert.equal(commandCenterOwnerProfile("coach"),true);assert.equal(commandCenterOwnerProfile("admin"),true);assert.equal(commandCenterOwnerProfile("player"),false);assert.equal(commandCenterOwnerProfile(null),false);});

import {buildProtocolOverview,protocolAreas,protocolSources,readProtocolCounts,safeCount,summarizeProtocolSources} from "../lib/command-center-protocol.ts";
test("protocol inventory unique and covers RBA, RTB, separate business and common governance",()=>{
 assert.equal(new Set(protocolAreas.map(a=>a.id)).size,protocolAreas.length);
 assert.equal(new Set(protocolSources.map(s=>s[1])).size,protocolSources.length);
 for(const a of protocolAreas) for(const k of a.keys) assert.ok(protocolSources.some(s=>s[1]===k));
 for(const id of ["web","payment","domestic","homecourt","dhub","journal","recordings","international","gpd","team","partners","store","rtb","independent","finance","automation","governance"]) assert.ok(protocolAreas.some(a=>a.id===id));
});
test("zero counts are evidence of a read only; missing, malformed, wrong-project or repeated rows stay unknown",()=>{
 for(const v of [-1,NaN,Infinity,0.2,undefined,"0",null]) assert.equal(safeCount(v),null);
 assert.equal(safeCount(0),0);
 const results=protocolSources.map(([business,table])=>({business,table,count:0}));
 const all=buildProtocolOverview(results);
 assert.equal(all.find(a=>a.id==="rtb").coverage,"指定台帳取得");
 assert.equal(all.find(a=>a.id==="independent").coverage,"独立原本未接続");
 assert.ok(all.every(a=>a.release==="個別検証・承認待ち"));
 const rba=results.find(r=>r.table==="profiles");
 const wrong=[...results.filter(r=>r!==rba),{...rba,business:"RTB"}];
 assert.equal(buildProtocolOverview(wrong).find(a=>a.id==="homecourt").coverage,"一部取得");
 assert.equal(buildProtocolOverview([...results,rba]).find(a=>a.id==="homecourt").coverage,"一部取得");
 assert.ok(buildProtocolOverview([]).filter(a=>a.keys.length).every(a=>a.coverage==="未確認"));
});
test("independent readers never cross businesses; failures do not turn into zeros",async()=>{
 const seen=[];
 const rows=await readProtocolCounts({RBA:async table=>{seen.push(table);if(table==="profiles")throw Error("unavailable");return 0;}});
 assert.ok(seen.every(k=>!k.startsWith("rtb_")));
 assert.ok(rows.filter(r=>r.business==="RTB").every(r=>r.count===null));
 assert.equal(rows.find(r=>r.table==="profiles").count,null);
 assert.equal(rows.find(r=>r.table==="service_offers").count,0);
 const rtb=await readProtocolCounts({RTB:async table=>{assert.ok(table.startsWith("rtb_"));return 1;}});
 assert.ok(rtb.filter(r=>r.business==="RBA").every(r=>r.count===null));
});
test("protocol page is owner and admin gated before reads, no public link or new credential",()=>{
 const page=fs.readFileSync(new URL("../app/ja/my-homecourt/app/command-center/protocol/page.tsx",import.meta.url),"utf8");
 const server=fs.readFileSync(new URL("../lib/command-center-protocol-server.ts",import.meta.url),"utf8");
 const parent=fs.readFileSync(new URL("../app/ja/my-homecourt/app/command-center/page.tsx",import.meta.url),"utf8");
 assert.ok(page.includes("index:false,follow:false"));
 assert.ok(page.indexOf("await requireCommandCenterOwner(")<page.indexOf("await loadProtocolCoverage()"));
 assert.ok(parent.indexOf("await requireCommandCenterOwner(")<parent.indexOf("/command-center/protocol"));
 const auth=fs.readFileSync(new URL("../lib/command-center-owner.ts",import.meta.url),"utf8");
 assert.ok(auth.includes('/ja/my-homecourt/app/command-center/protocol'));
 assert.ok(server.includes('import "server-only"'));
 assert.ok(server.includes('count:"exact",head:true'));
 assert.ok(server.includes('rtbConfig?.url==="https://hehdpmirvedudejzcuih.supabase.co"'));
 assert.doesNotMatch(server,/\.insert\(|\.update\(|\.upsert\(|\.delete\(|\.rpc\(/);
});

test("independent RTB reads start even when every RBA worker is delayed",async()=>{
 let unblock;const blocked=new Promise(resolve=>{unblock=resolve;});
 const seen=[];const pending=readProtocolCounts({RBA:async()=>{await blocked;return 1;},RTB:async table=>{seen.push(table);return 0;}});
 try{await new Promise(resolve=>setImmediate(resolve));assert.equal(seen.length,5);assert.ok(seen.every(t=>t.startsWith("rtb_")));}finally{unblock();}
 const rows=await pending;assert.equal(rows.length,35);assert.equal(new Set(rows.map(r=>r.table)).size,35);
});
test("summary counts each source once, distinguishes missing/zero and rejects duplicates or wrong business",()=>{
 const rows=protocolSources.map(([business,table])=>({business,table,count:0}));
 assert.deepEqual(summarizeProtocolSources(rows),[{business:"RBA",total:30,available:30,unknown:0,empty:30},{business:"RTB",total:5,available:5,unknown:0,empty:5}]);
 const one=rows.find(r=>r.table==="profiles"),r=rows.find(r=>r.table==="rtb_intro_slots");
 const changed=[...rows.filter(x=>x!==r),{...r,business:"RBA"},one];
 assert.deepEqual(summarizeProtocolSources(changed),[{business:"RBA",total:30,available:29,unknown:1,empty:29},{business:"RTB",total:5,available:4,unknown:1,empty:4}]);
});


test("registration process is present in all current public locales, no new payment target",()=>{
 const guide=fs.readFileSync(new URL("../components/registration-process-guide.tsx",import.meta.url),"utf8");
 const ja=fs.readFileSync(new URL("../app/ja/registration/page.tsx",import.meta.url),"utf8");
 const localized=fs.readFileSync(new URL("../components/localized-registration.tsx",import.meta.url),"utf8");
 assert.ok(ja.includes('<RegistrationProcessGuide locale="ja"/>'));
 assert.ok(localized.includes('<RegistrationProcessGuide locale={locale}/>'));
 for(const locale of ['ja','en','"zh-tw"','ko','ms']) assert.ok(guide.includes(locale+':{title:'));
 assert.doesNotMatch(guide,/https?:\/\/|href=|<form\b|onSubmit=|\bStripe\b/);
 assert.ok(guide.includes("未確定の日程・料金・対戦相手は確約しません"));
});

test("partial event source never accepts a unique ledger candidate",()=>{
 const row={source:"team",event:"okinawa-camp-2026",session:"cs_1",intent:"pi_1",paid:true,stage:"deposit"};
 const g=reconcile([payment({stage:"deposit"})],[row],new Set()).groups[0];
 assert.equal(g.dbIdMatched,0);assert.equal(g.dbUnknown,1);assert.equal(g.stages.unknown.net,1000);
});
test("deposit and balance are separated by unique ledger ownership, metadata conflicts stay pending",()=>{
 const p=(id,stage,amount)=>payment({session:"cs_"+id,intent:"pi_"+id,charge:"ch_"+id,event:"rizehope_japan_2027",intentEvent:"rizehope_japan_2027",stage,intentStage:stage,amount,received:amount,captured:amount});
 const paymentRows=[p("d","deposit",33000),p("b","balance",33000),p("x","deposit",33000)];
 const ref=(id,stage)=>({source:"team",event:"rizehope-2027",session:"cs_"+id,intent:"pi_"+id,paid:true,stage});
 const refs=[ref("d","deposit"),ref("b","balance"),ref("x","balance")];
 const r=reconcile(paymentRows,refs,new Set(["rizehope-2027"]));const g=r.groups[0];
 assert.equal(g.stages.deposit.net,33000);assert.equal(g.stages.balance.net,33000);assert.equal(g.stages.unknown.net,33000);
 assert.equal(r.anomalies.payment_stage_conflict,1);assert.equal(g.reviewNet,33000);
 assert.equal(Object.values(g.stages).reduce((sum,x)=>sum+x.net,0),g.net);
});
test("refund and dispute stay under review even with both identifiers and stage matching",()=>{
 const ref={source:"db",event:"okinawa-camp-2026",session:"cs_1",intent:"pi_1",paid:true,stage:"full"};
 const g=reconcile([payment({refunded:100,disputed:true,stage:"full"})],[ref],new Set(["okinawa-camp-2026"])).groups[0];
 assert.equal(g.dbIdMatched,1);assert.equal(g.stages.full.net,900);assert.equal(g.reviewCount,1);assert.equal(g.reviewNet,900);
});
test("duplicate owner rows across adapters cannot establish stage or confirmation",()=>{
 const ref={source:"db",event:"okinawa-camp-2026",session:"cs_1",intent:"pi_1",paid:true,stage:"full"};
 const g=reconcile([payment()],[ref,{...ref,source:"legacy"}],new Set(["okinawa-camp-2026"])).groups[0];
 assert.equal(g.dbIdMatched,0);assert.equal(g.unmatched,1);assert.equal(g.stages.unknown.net,1000);
});
test("payment stages preserve gross, refund, net and count without hidden currencies",()=>{
 const g=reconcile([payment({refunded:100})],[],new Set()).groups[0];
 for(const key of ["gross","net","count"])assert.equal(Object.values(g.stages).reduce((sum,x)=>sum+x[key],0),g[key]);
 assert.equal(Object.values(g.stages).reduce((sum,x)=>sum+x.refund,0),g.refund);
 assert.equal(g.reviewCount,1);
});
