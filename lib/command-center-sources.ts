import "server-only";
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
  return {slug:cleanString(e.slug),title:cleanString(e.title),date:cleanString(e.starts_at),status:cleanString(e.status),capacity:yen(e.capacity),applications:countEvent(applications.rows,id),orders:countEvent(orders.rows,id),budgetRevenue:yen(ledger?.budget_revenue_jpy),budgetCost:yen(ledger?.budget_cost_jpy),budgetProfit:budgetProfit(ledger?.budget_revenue_jpy,ledger?.budget_cost_jpy),recordedRevenue:yen(ledger?.actual_revenue_jpy),recordedCost:yen(ledger?.actual_cost_jpy),costRows:c?.length??null,costCoverage:costCoverage(c?.length??null),closeStatus:cleanString(ledger?.close_status)||"未確認"};
 })??null;
 return {sources:sources.map(([name,r])=>({name,count:r.rows?.length??null,completedAt:r.completedAt})),events:eventRows,orderStates:orders.rows?sourceStates(orders.rows,"status"):null,transactionStates:transactions.rows?sourceStates(transactions.rows,"status"):null,webhookStates:webhooks.rows?sourceStates(webhooks.rows.filter(r=>r.livemode===true),"processing_status"):null};
}
