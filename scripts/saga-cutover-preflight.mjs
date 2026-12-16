// Read-only preflight. Run in an authorized server environment; never print credentials or provider payloads.
import { pathToFileURL } from "node:url";
const ACCOUNT="acct_1UGdxZRXDnnSs6XN";
const DB_HOST="ctngdzzorhzpdxswahzl.supabase.co";
const WEBHOOK="https://riotbasketballacademy.com/api/clinics/saga-winter-20261228/webhook";
const EVENT="rba_saga_fukuoka_winter_2026";
const EVENTS=new Set([EVENT,"saga_fukuoka_2days_2026"]);
const PLANS=["am","pm","evening","daytime","full","day2am","day2pm","day2full","bothdaytime","bothfull"];
const SLOTS=["28am","28pm","28eve","29am","29pm"];
const WEBHOOK_EVENTS=["checkout.session.completed","checkout.session.async_payment_succeeded","checkout.session.async_payment_failed","checkout.session.expired","charge.refunded","charge.dispute.created","charge.dispute.updated","charge.dispute.closed"];
const FLAGS=["SAGA_DIRECT_RELEASE_APPROVED","SAGA_TWO_DAY_ENABLED","SAGA_MANUAL_LINKS_RETIRED","SAGA_LEGACY_RECONCILED","SAGA_DIRECT_CHECKOUT_READY","SAGA_CONFIRMATION_READY"];

function trustedDb(value){
 try {const u=new URL(value);return u.protocol==="https:"&&u.hostname===DB_HOST&&u.origin===value.replace(/\/$/,"")&&!u.username&&!u.password;}catch{return false;}
}
export function configuration(env){
 const stripe=env.SAGA_STRIPE_SECRET_KEY||env.STRIPE_SECRET_KEY||"";
 const db=env.SAGA_SUPABASE_SECRET_KEY||env.SUPABASE_SERVICE_ROLE_KEY||"";
 const dbUrl=env.SAGA_SUPABASE_URL||env.NEXT_PUBLIC_SUPABASE_URL||"";
 return {
  stripe:/^(rk|sk)_live_\S+$/.test(stripe),
  database:trustedDb(dbUrl)&&(/^(sb_secret_\S+|eyJ[\w.-]+)$/.test(db)),
  webhook: /^whsec_\S+$/.test(env.SAGA_WEBHOOK_SECRET||""),
  capacities:SLOTS.every(s=>env["SAGA_CAPACITY_"+s.toUpperCase()]==="25"),
  flags:FLAGS.filter(f=>env[f]!=="true"),
 };
}
function check(condition,code){return {code,ok:!!condition};}
async function readJson(fetcher,url,headers){
 const r=await fetcher(url,{method:"GET",headers,cache:"no-store",redirect:"error",signal:AbortSignal.timeout(20000)});
 if(!r.ok)throw Error("read_failed");
 return r.json();
}
async function stripeList(fetcher,headers,path,query={}){
 const data=[];let cursor;
 for(let i=0;i<100;i++){
  const u=new URL("https://api.stripe.com/v1/"+path);
  for(const [k,v] of Object.entries({limit:"100",...query,...(cursor?{starting_after:cursor}:{})}))u.searchParams.set(k,v);
  const result=await readJson(fetcher,u.toString(),headers);
  if(!Array.isArray(result.data)||typeof result.has_more!=="boolean")throw Error("bad_page");
  data.push(...result.data);
  if(!result.has_more)return data;
  const next=result.data.at(-1)?.id;if(!next||next===cursor)throw Error("bad_cursor");cursor=next;
 }
 throw Error("page_limit");
}
async function dbList(fetcher,headers,table,columns){
 const rows=[];
 for(let i=0;i<100;i++){
  const u=new URL("https://"+DB_HOST+"/rest/v1/"+table);
  u.searchParams.set("select",columns);u.searchParams.set("limit","100");u.searchParams.set("offset",String(i*100));
  // Stable ordering is essential when paging; do not expose identifiers in the report.
  u.searchParams.set("order",table==="saga_winter_legacy_holds"?"source_ref.asc":"id.asc");
  const page=await readJson(fetcher,u.toString(),headers);
  if(!Array.isArray(page)||page.length>100)throw Error("bad_db_page");rows.push(...page);
  if(page.length<100)return rows;
 }
 throw Error("db_page_limit");
}
export async function inspect(env=process.env,fetcher=fetch){
 const config=configuration(env);
 const checks=[check(config.stripe,"stripe_live_key_present"),check(config.database,"database_key_and_project_present"),check(config.webhook,"webhook_secret_present"),check(config.capacities,"all_five_slots_25")];
 const counts={};
 const sourceIds=(env.SAGA_JOTFORM_APPLICATION_IDS??"").split(/\s*,\s*/).filter(Boolean);
 const sourceValid=sourceIds.length>0&&sourceIds.every(id=>/^\d{19}$/.test(id))&&new Set(sourceIds).size===sourceIds.length;
 checks.push(check(sourceValid,"jotform_source_manifest_valid"));
 if(config.stripe){
  const headers={Authorization:"Bearer "+(env.SAGA_STRIPE_SECRET_KEY||env.STRIPE_SECRET_KEY)};
  try{
   const account=await readJson(fetcher,"https://api.stripe.com/v1/account",headers);
   const correct=account.id===ACCOUNT;
   checks.push(check(correct,"stripe_account_verified"));
   if(correct){
    const [links,sessions,endpoints]=await Promise.all([
     stripeList(fetcher,headers,"payment_links"),
     stripeList(fetcher,headers,"checkout/sessions",{status:"open"}),
     stripeList(fetcher,headers,"webhook_endpoints")
    ]);
    const legacy=links.filter(x=>EVENTS.has(x.metadata?.event));
    const ids=new Set(legacy.map(x=>x.id));
    const active=legacy.filter(x=>x.active!==false);
    const open=sessions.filter(x=>ids.has(typeof x.payment_link==="string"?x.payment_link:x.payment_link?.id)||EVENTS.has(x.metadata?.event));
    const exact=endpoints.filter(x=>x.url===WEBHOOK);
    counts.legacyLinks=legacy.length;counts.activeLegacyLinks=active.length;counts.openSagaSessions=open.length;counts.webhookEndpoints=exact.length;
    checks.push(check(PLANS.every(plan=>legacy.some(x=>x.metadata?.event===EVENT&&x.metadata?.plan===plan&&x.livemode===true)),"legacy_plan_inventory_complete"),check(active.length===0,"legacy_links_retired"),check(open.length===0,"no_open_saga_sessions"),check(exact.length===1&&exact[0].livemode===true&&exact[0].status==="enabled"&&WEBHOOK_EVENTS.every(e=>exact[0].enabled_events?.includes(e)),"webhook_endpoint_event_coverage"));
   }
  }catch{checks.push(check(false,"stripe_source_read_complete"));}
 }
 if(config.database){
  const key=env.SAGA_SUPABASE_SECRET_KEY||env.SUPABASE_SERVICE_ROLE_KEY;
  const headers={apikey:key,...(key.startsWith("eyJ")?{Authorization:"Bearer "+key}:{})};
  try{
   const [markers,legacy,native]=await Promise.all([
    dbList(fetcher,headers,"saga_winter_cutover","id,ready,reconciliation_ref,verified_at"),
    dbList(fetcher,headers,"saga_winter_legacy_holds","source_ref,slots,release_approved_at"),
    dbList(fetcher,headers,"saga_winter_applications","id,slots,release_approved_at")
   ]);
   const holds=[...legacy,...native].filter(x=>!x.release_approved_at);
   const totals=Object.fromEntries(SLOTS.map(s=>[s,holds.filter(x=>Array.isArray(x.slots)&&x.slots.includes(s)).length]));
   const slotsValid=holds.every(x=>Array.isArray(x.slots)&&x.slots.length>0&&x.slots.every(s=>SLOTS.includes(s))&&new Set(x.slots).size===x.slots.length);
   if(sourceValid){
    const referencedIds=new Set(legacy.map(row=>row.source_ref));
    counts.jotformApplications=sourceIds.length;
    counts.jotformWithoutHold=sourceIds.filter(id=>!referencedIds.has("jotform:"+id)).length;
    checks.push(check(counts.jotformWithoutHold===0,"jotform_source_hold_coverage"));
   }
   counts.legacyHolds=legacy.length;counts.nativeApplications=native.length;counts.slots=totals;
   checks.push(check(markers.length===1&&markers[0].ready===true&&!!markers[0].reconciliation_ref&&!!markers[0].verified_at,"independent_reconciliation_marker"),check(slotsValid&&Object.values(totals).every(n=>n<=25),"hold_slot_integrity"));
  }catch{checks.push(check(false,"database_source_read_complete"));}
 }
 // This report cannot establish bank/Square reconciliation or signed delivery; it never authorizes launch.
 return {technicalChecksPassed:checks.every(x=>x.ok),checks,counts,unsetReleaseFlags:config.flags,manualEvidenceRequired:["complete source-ID reconciliation including bank and Square","verified old public form retirement and unpaid applicant continuation","signed webhook delivery and replay tests","confirmation delivery and rollback verification"],launchAuthorized:false};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const result=await inspect();console.log(JSON.stringify(result,null,2));
 if(!result.technicalChecksPassed||result.unsetReleaseFlags.length)process.exitCode=1;
}
