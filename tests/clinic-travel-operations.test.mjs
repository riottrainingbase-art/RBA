import {test} from "node:test";
import assert from "node:assert/strict";
import {readRegistry,parseFormRows,reconcileEvents,verifiedRouteEvidence,requiredPairs,buildTravelReport,estimateFuelCost,hostFormID} from "../lib/clinic-travel-operations.mjs";
import {calculateDrivingEvidence} from "../lib/clinic-travel-route-provider.mjs";
import {routeLeg} from "../lib/clinic-travel-planner.mjs";
const now="2026-12-12T12:00:00Z",source="https://example.com/public-fixture";
const p=(id,kind,lat,lng,driveGroup="fixture-main")=>({id,kind,lat,lng,driveGroup,label:"Fixture "+id,source,checkedAt:now,publicVerified:true});
const A=p("A","venue",35,139),B=p("B","venue",35.2,139.2),C=p("C","team-base",35.1,139.1),D=p("D","municipality",35.1,139.1,"fixture-island");
const e=(key,databaseSlug,placeId,date)=>({key,databaseSlug,placeId,coachId:"C1",start:date+"T09:00:00+09:00",end:date+"T17:00:00+09:00",expectedState:"confirmed",source,checkedAt:now});
const config={places:[A,B,C,D],aliases:[{kind:"team",value:"Fixture Club",placeId:"C"},{kind:"municipality",value:"Fixture Pref City",placeId:"D"}],events:[e("event-a","db-a","A","2027-01-16"),e("rizehope-2027","db-b","B","2027-01-18")]};
const registry=readRegistry(config);
const db=config.events.map(x=>({slug:x.databaseSlug,date:x.start,endDate:x.end,status:x.expectedState}));
const host=(id,team,region,dates)=>({id,form_id:hostFormID,status:"ACTIVE",answers:{one:{text:"チーム・団体名",answer:team},two:{text:"都道府県・地域",answer:region},three:{text:"開催希望日（2027年1月〜6月・日本時間）",answer:dates},private:{text:"返信先メール",answer:"private@example.invalid"},address:{text:"自由記入",answer:"PRIVATE HOME ADDRESS"}}});
const route=(from,to,km,minutes)=>({from,to,mode:"driving",source,checkedAt:now,km,minutes});
const evidence=[route("A","C",20,40),route("C","B",20,40),route("A","B",35,60)];
test("registry rejects private/unverified locations, duplicates, cancelled event state",()=>{
 assert.ok(registry);
 assert.equal(readRegistry({...config,places:[{...A,publicVerified:false},B,C,D]}),null);
 assert.equal(readRegistry({...config,places:[...config.places,A]}),null);
 assert.equal(readRegistry({...config,events:[{...config.events[0],expectedState:"cancelled"},config.events[1]]}),null);
 assert.equal(readRegistry({...config,events:[...config.events,{...config.events[0],key:"duplicate-db"}]}),null);
});
test("only exact verified public aliases and valid dates, no PII returned",()=>{
 const rows=parseFormRows(hostFormID,[host("1","Fixture Club","",["2027年1月17日（日）","2027年1月17日（日）","2027年2月30日","日程は相談して決めたい"]),host("2","unknown","Fixture Pref",[])],registry);
 assert.equal(rows[0].base.id,"C");assert.deepEqual(rows[0].candidateDates,["2027-01-17"]);
 assert.equal(rows[1].base,null);assert.equal(rows[1].candidateDate,null);
 assert.ok(!JSON.stringify(rows).includes("private@example.invalid"));
 assert.ok(!JSON.stringify(rows).includes("PRIVATE HOME ADDRESS"));
 assert.equal(parseFormRows(hostFormID,[host("1","Fixture Club","",[]),host("1","Fixture Club","",[])],registry),null);
 assert.equal(parseFormRows(hostFormID,[{...host("1","Fixture Club","",[]),form_id:"wrong"}],registry),null);
 assert.equal(parseFormRows("263378275104055",[{id:"3",form_id:"263378275104055",status:"ACTIVE",answers:{one:{text:"チーム名",answer:"Unverified club"}}}],registry)[0].base,null);
});
test("event times and active status must match exact approved registry",()=>{
 const verified=reconcileEvents(db,registry);assert.equal(verified.events.length,2);
 assert.equal(reconcileEvents([{...db[0],status:"cancelled"},db[1]],registry).events.length,1);
 assert.equal(reconcileEvents([{...db[0],endDate:"2027-01-16T18:00:00+09:00"},db[1]],registry).events.length,1);
 assert.equal(reconcileEvents(null,registry).events.length,0);
});
test("candidate insertion, same date hold, 90-day horizon, fuel estimation and missing values",()=>{
 const {events}=reconcileEvents(db,registry);
 const hostRows=parseFormRows(hostFormID,[host("1","Fixture Club","",["2027年1月16日（土）","2027年1月17日（日）","2027年6月12日（土）"])],registry);
 const report=buildTravelReport({events,hostRows,routes:evidence,coachId:"C1",windowStart:"2026-12-12",windowEnd:"2027-03-12",bufferMinutes:600});
 const good=report.candidates.find(x=>x.date==="2027-01-17");
 assert.equal(good.extraKm,5);assert.equal(good.extraMinutes,20);assert.equal(good.status,"review");
 assert.equal(report.candidates.find(x=>x.date==="2027-01-16").status,"hold");
 assert.match(report.candidates.find(x=>x.date==="2027-06-12").reason,/対象外/);
 assert.equal(estimateFuelCost(100,10,170),1700);assert.equal(estimateFuelCost(null,10,170),null);
 assert.equal(estimateFuelCost(100,0,170),null);assert.equal(routeLeg(A,A,[]).routeKm,0);
 assert.deepEqual(requiredPairs(events,[],hostRows,"C1").slice(0,1),[{from:"A",to:"B"}]);
 assert.equal(verifiedRouteEvidence([{...evidence[0],checkedAt:"2026-11-01T00:00:00Z"}],registry,now).length,0);
});
test("detect every overlapping same-coach event, including nested overlaps",()=>{
 const {events}=reconcileEvents(db,registry);
 const long={...events[0],end:"2027-01-18T10:00:00+09:00"};
 const middle={...events[0],id:"mid",start:"2027-01-17T08:00:00+09:00",end:"2027-01-17T09:00:00+09:00"};
 const report=buildTravelReport({events:[long,middle,events[1]]});
 assert.equal(report.conflicts.length,2);
});
test("paid routing disabled by default, capped and sends only approved coordinates; island routing excluded",async()=>{
 let requests=0;const captured=[];
 const fetcher=async(url,options)=>{requests++;captured.push({url,body:JSON.parse(options.body)});return {ok:true,json:async()=>({routes:[{distanceMeters:20000,duration:"2400s"}]})};};
 const args={registry,pairs:[{from:"A",to:"B"},{from:"A",to:"D"},{from:"A",to:"B"},{from:"A",to:"C"}],now,fetcher,key:"fixture",limit:1};
 assert.equal((await calculateDrivingEvidence(args)).requested,0);assert.equal(requests,0);
 assert.equal((await calculateDrivingEvidence({...args,approval:true})).requested,0);assert.equal(requests,0);
 const res=await calculateDrivingEvidence({...args,approval:true,quotaConfirmed:true});
 assert.equal(res.requested,1);assert.equal(res.routes[0].km,20);assert.equal(res.routes[0].minutes,40);assert.equal(res.status,"partial");
 assert.deepEqual(captured[0].body.origin,{location:{latLng:{latitude:A.lat,longitude:A.lng}}});
 assert.ok(!JSON.stringify(captured).includes("Fixture Club"));
 assert.ok(!JSON.stringify(res).includes("fixture\"")); // key is never part of returned data
});
test("provider failure cannot produce zero distance or a successful result",async()=>{
 const res=await calculateDrivingEvidence({registry,pairs:[{from:"A",to:"B"}],approval:true,quotaConfirmed:true,key:"fixture-secret",limit:1,now,fetcher:async()=>({ok:true,json:async()=>({routes:[{distanceMeters:0,duration:"0s"}]})})});
 assert.equal(res.routes.length,0);assert.equal(res.failed,1);assert.equal(res.status,"partial");
});
