import "server-only";
import {readRegistry,hostFormID,teamForms,parseFormRows,reconcileEvents,verifiedRouteEvidence,requiredPairs,buildTravelReport,estimateFuelCost} from "./clinic-travel-operations.mjs";
import {calculateDrivingEvidence} from "./clinic-travel-route-provider.mjs";
import {miyagiAdmin} from "@/lib/miyagi-united-server";
import {formSources,countFormRows,budgetProfit,costCoverage,yen,sourceStates,type FormRead} from "./command-center-operations";
type Row=Record<string,unknown>;
const cleanString=(v:unknown)=>typeof v==="string"?v:"";
const asRows=(v:unknown):Row[]=>{if(!Array.isArray(v)||v.some(r=>!r||typeof r!=="object"))throw Error("invalid rows");return v as Row[];};
type Read={rows:Row[]|null;completedAt:string};
/** No PII, exact counts and stable ordering. Partial pages never published. */
async function readDB(table:string,key:string,select:string):Promise<Read>{
 const admin=miyagiAdmin();
 if(!admin)return {rows:null,completedAt:new Date().toISOString()};
 const all:Row[]=[];const ids=new Set<string>();let expected:number|null=null;
 try{
  for(let offset=0;offset<20000;offset+=500){
   const {data,error,count}=await admin.from(table).select(select,{count:"exact"}).order(key).range(offset,offset+499);
   if(error||!data||count===null||!Number.isSafeInteger(count)||count<0||(expected!==null&&expected!==count))break;
   expected=count;
   for(const row of asRows(data)){const id=cleanString(row[key]);if(!id||ids.has(id))throw Error("unstable page");ids.add(id);all.push(row);}
   if(all.length===expected)return {rows:all,completedAt:new Date().toISOString()};
   if(data.length<500||all.length>expected)break;
  }
 }catch{/* no error body or raw records in logs */}
 return {rows:null,completedAt:new Date().toISOString()};
}
async function jotRequest(path:string,key:string){
 const res=await fetch("https://api.jotform.com"+path,{headers:{APIKEY:key},cache:"no-store",redirect:"error",signal:AbortSignal.timeout(6000)});
 if(!res.ok)throw Error("jotform_unavailable");
 const envelope=await res.json() as {responseCode?:number;content?:unknown};
 if(envelope.responseCode!==200)throw Error("jotform_error");
 return envelope.content;
}
export async function readJotform(){
 const key=process.env.RBA_COMMAND_CENTER_JOTFORM_READ_KEY,username=process.env.RBA_COMMAND_CENTER_JOTFORM_USERNAME;
 const fail=(status:FormRead["status"])=>formSources.map(f=>({...f,active:null,other:null,status}));
 if(!key||!username)return {forms:fail("not_configured"),completedAt:new Date().toISOString()};
 try{
  const u=await jotRequest("/user",key) as {username?:unknown}|null;
  if(!u||u.username!==username)return {forms:fail("account_unverified"),completedAt:new Date().toISOString()};
 }catch{return {forms:fail("account_unverified"),completedAt:new Date().toISOString()};}
 const forms:FormRead[]=[];
 // Keep bounded concurrency and finite pages; every form is an independent source.
 for(let start=0;start<formSources.length;start+=5){
  const batch=await Promise.all(formSources.slice(start,start+5).map(async f=>{
   try{
    const form=await jotRequest("/form/"+f.id,key) as {id?:unknown;username?:unknown}|null;
    if(!form||form.id!==f.id||form.username!==username)throw Error("form ownership not verified");
    const rows:unknown[]=[];let done=false;
    for(let offset=0;offset<20000;offset+=500){
     const page=asRows(await jotRequest("/form/"+f.id+"/submissions?limit=500&offset="+offset+"&orderby=id",key));
     rows.push(...page);
     if(page.length<500){done=true;break;}
    }
    if(!done)throw Error("incomplete page");
    const counts=countFormRows(f.id,rows);
    // Only aggregates leave the server; answers are neither logged nor persisted.
    return {...f,...counts,status:"verified" as const};
   }catch{return {...f,active:null,other:null,status:"incomplete" as const};}
  }));
  forms.push(...batch);
 }
 return {forms,completedAt:new Date().toISOString()};
}
export async function readManagement(){
 const [events,finance,costs,applications,orders,transactions,offers,routes,webhooks]=await Promise.all([
  readDB("events","id","id,slug,event_code,title,starts_at,ends_at,status,capacity"),
  readDB("event_financials","event_id","event_id,budget_revenue_jpy,budget_cost_jpy,actual_revenue_jpy,actual_cost_jpy,refunds_jpy,paid_participants,close_status"),
  readDB("operating_costs","id","id,event_id,category,amount_jpy,payment_status"),
  readDB("program_applications","id","id,event_id,status"),
  readDB("platform_orders","id","id,event_id,status,currency,provider"),
  readDB("transaction_ledger","id","id,order_id,status,currency,provider,transaction_type"),
  readDB("service_offers","id","id,slug,title,starts_at,ends_at,capacity,availability_status,publication_status"),
  readDB("payment_routes","id","id,service_offer_id,provider,active"),
  readDB("stripe_webhook_events","id","id,processing_status,livemode,received_at,processed_at"),
 ]);
 const sources=[["共通イベント",events],["収支台帳",finance],["経費明細",costs],["共通申込",applications],["共通注文",orders],["取引台帳",transactions],["サービス",offers],["決済導線",routes],["Webhook",webhooks]] as const;
 const countEvent=(rows:Row[]|null,id:string)=>rows===null?null:rows.filter(x=>x.event_id===id).length;
 const eventRows=events.rows?.map(e=>{
  const id=cleanString(e.id),f=finance.rows?.filter(x=>x.event_id===id);
  const ledger=f?.length===1?f[0]:null;
  const c=costs.rows?.filter(x=>x.event_id===id)??null;
  return {slug:cleanString(e.slug),title:cleanString(e.title),date:cleanString(e.starts_at),endDate:cleanString(e.ends_at),status:cleanString(e.status),capacity:yen(e.capacity),applications:countEvent(applications.rows,id),orders:countEvent(orders.rows,id),budgetRevenue:yen(ledger?.budget_revenue_jpy),budgetCost:yen(ledger?.budget_cost_jpy),budgetProfit:budgetProfit(ledger?.budget_revenue_jpy,ledger?.budget_cost_jpy),recordedRevenue:yen(ledger?.actual_revenue_jpy),recordedCost:yen(ledger?.actual_cost_jpy),costRows:c?.length??null,costCoverage:costCoverage(c?.length??null),closeStatus:cleanString(ledger?.close_status)||"未確認"};
 })??null;
 return {sources:sources.map(([name,r])=>({name,count:r.rows?.length??null,completedAt:r.completedAt})),events:eventRows,orderStates:orders.rows?sourceStates(orders.rows,"status"):null,transactionStates:transactions.rows?sourceStates(transactions.rows,"status"):null,webhookStates:webhooks.rows?sourceStates(webhooks.rows.filter(r=>r.livemode===true),"processing_status"):null};
}


/** Read-only, owner-gated by the Command Center caller. Raw Jotform answers are not returned. */
type TravelEventRow={slug:string;date:string;endDate:string;status:string};
export async function readClinicTravelEventSource(){
 const read=await readDB("events","id","id,slug,starts_at,ends_at,status");
 return {events:read.rows?.map(e=>({slug:cleanString(e.slug),date:cleanString(e.starts_at),endDate:cleanString(e.ends_at),status:cleanString(e.status)}))??null,completedAt:read.completedAt};
}
export async function readClinicTravel(management:{events:TravelEventRow[]|null}){
 const now=new Date().toISOString();
 const registry=readRegistry(process.env.RBA_CLINIC_TRAVEL_REGISTRY_JSON);
 const {events,unverified}=reconcileEvents(management.events,registry);
 const horizon=new Date(Date.parse(now)+90*86400000).toISOString();
 const planned=events.filter(e=>Date.parse(e.end)>=Date.parse(now)&&Date.parse(e.start)<Date.parse(horizon));
 const key=process.env.RBA_COMMAND_CENTER_JOTFORM_READ_KEY;
 const username=process.env.RBA_COMMAND_CENTER_JOTFORM_USERNAME;
 const formIDs=[hostFormID,...teamForms.map(f=>f.id)];
 type FormStatus="verified"|"not_configured"|"account_unverified"|"incomplete";
 const formStates:{id:string;status:FormStatus;rows:number|null;locationMissing:number|null}[]=[];
 const teamRows:NonNullable<ReturnType<typeof parseFormRows>>=[];
 const hostRows:NonNullable<ReturnType<typeof parseFormRows>>=[];
 let account:FormStatus="not_configured";
 if(key&&username){
  try{const u=await jotRequest("/user",key) as {username?:unknown}|null;account=u?.username===username?"verified":"account_unverified";}catch{account="account_unverified";}
 }
 for(const id of formIDs){
  if(account!=="verified"||!key){formStates.push({id,status:account,rows:null,locationMissing:null});continue;}
  try{
   const form=await jotRequest("/form/"+id,key) as {id?:unknown;username?:unknown}|null;
   if(!form||form.id!==id||form.username!==username)throw Error("unverified form");
   const rows:Row[]=[];let complete=false;
   for(let offset=0;offset<20000;offset+=500){
    const page=asRows(await jotRequest("/form/"+id+"/submissions?limit=500&offset="+offset+"&orderby=id",key));
    if(page.length>500)throw Error("invalid page");
    rows.push(...page);if(page.length<500){complete=true;break;}
   }
   if(!complete)throw Error("incomplete");
   const parsed=parseFormRows(id,rows,registry);
   if(!parsed)throw Error("invalid submission identities");
   formStates.push({id,status:"verified",rows:parsed.length,locationMissing:parsed.filter(x=>!x.base).length});
   if(id===hostFormID)hostRows.push(...parsed);else teamRows.push(...parsed);
  }catch{formStates.push({id,status:"incomplete",rows:null,locationMissing:null});}
 }
 const coachId=process.env.RBA_CLINIC_TRAVEL_PLANNING_COACH_ID||null;
 const rawBuffer=process.env.RBA_CLINIC_TRAVEL_BUFFER_MINUTES;
 const bufferMinutes=rawBuffer&&/^\d+$/.test(rawBuffer)&&Number(rawBuffer)>0&&Number(rawBuffer)<=2880?Number(rawBuffer):null;
 const known=verifiedRouteEvidence(process.env.RBA_CLINIC_TRAVEL_EVIDENCE_JSON,registry,now);
 const windowStart=new Date(Date.parse(now)+9*3600000).toISOString().slice(0,10);
 const windowEnd=new Date(Date.parse(horizon)+9*3600000).toISOString().slice(0,10);
 const inWindowHosts=hostRows.map(h=>({...h,candidateDates:h.candidateDates.filter(d=>d>=windowStart&&d<windowEnd)}));
 const pairs=requiredPairs(planned,teamRows,inWindowHosts,coachId);
 const routeKey=process.env.RBA_CLINIC_TRAVEL_GOOGLE_ROUTES_KEY;
 const rawLimit=process.env.RBA_CLINIC_TRAVEL_ROUTE_REQUEST_LIMIT;
 const limit=rawLimit&&/^\d+$/.test(rawLimit)?Number(rawLimit):0;
 const routing=await calculateDrivingEvidence({
  registry,pairs,known,now,key:routeKey??"",limit,
  approval:process.env.RBA_CLINIC_TRAVEL_PAID_ROUTING_APPROVED==="true",
  quotaConfirmed:process.env.RBA_CLINIC_TRAVEL_PROVIDER_QUOTA_CONFIRMED==="true",
 });
 const report=buildTravelReport({events:planned,teamRows,hostRows,routes:[...known,...routing.routes],bufferMinutes,coachId,windowStart,windowEnd});
 const fuelKm=Number(process.env.RBA_CLINIC_TRAVEL_KM_PER_LITRE||NaN),fuelYen=Number(process.env.RBA_CLINIC_TRAVEL_YEN_PER_LITRE||NaN);
 // Return only verified public labels, event IDs, aggregate source states and travel computations.
 const placeLabels=Object.fromEntries(planned.map(e=>[e.id,e.venue.label]));
 const teamLabels=new Map(teamRows.map(r=>[r.id,r.base?.label??null]));
 return {now,horizon,registryReady:!!registry&&registry.places.size>0,eventsSourceReady:management.events!==null,unverified,planned:registry&&registry.places.size>0&&management.events!==null?planned.length:null,formStates,routeStatus:routing.status,routeRequests:routing.requested,bufferMinutes,placeLabels,
  teamLegs:report.teamLegs.map((r,i)=>({number:i+1,eventId:r.eventId,base:teamLabels.get(r.teamId??"")??null,status:r.status,leg:r.leg})),
  coachLegs:report.coachLegs.map(r=>({...r,fuelEstimate:estimateFuelCost(r.leg.routeKm,fuelKm,fuelYen)})),conflicts:report.conflicts,
  candidates:report.candidates.map((r,i)=>({number:i+1,requestNumber:hostRows.findIndex(h=>h.id===r.requestId)+1,date:r.date,place:r.place,status:r.status,reason:r.reason,before:r.before,after:r.after,beforeEvent:r.beforeEvent,afterEvent:r.afterEvent,extraKm:r.extraKm,extraMinutes:r.extraMinutes}))
 };
}
