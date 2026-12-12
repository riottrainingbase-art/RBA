import {clinicTravel, insertionDelta, routeLeg, dateJst} from "./clinic-travel-planner.mjs";

// Only verified public organisation/venue reference points are accepted. No raw submitted addresses.
const isObject=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const clean=v=>typeof v==="string"?v.trim():"";
const norm=v=>clean(v).normalize("NFKC").replace(/\s+/g,"");
const iso=v=>typeof v==="string"&&/(Z|[+-]\d{2}:\d{2})$/.test(v)&&Number.isFinite(Date.parse(v));
const safeID=v=>typeof v==="string"&&/^[A-Za-z0-9_-]{1,100}$/.test(v);
const source=v=>typeof v==="string"&&v.startsWith("https://")&&v.length<=500;
const number=v=>typeof v==="number"&&Number.isFinite(v);
const kinds=new Set(["venue","team-base","municipality"]);
export const hostFormID="262648437888073";
export const teamForms=[
 {id:"263223566035050",event:"rizehope-2027",team:"チーム正式名称",region:"所在地都道府県"},
 {id:"263378275104055",event:"chiba-league-2027",team:"チーム名",region:null}
];
export function readRegistry(raw){
 try{
  const r=typeof raw==="string"?JSON.parse(raw):raw;
  if(!isObject(r)||!Array.isArray(r.places)||!Array.isArray(r.events)||!Array.isArray(r.aliases)||r.places.length>500||r.events.length>500||r.aliases.length>1000)return null;
  const places=new Map(),aliases=new Map(),events=new Map(),dbSlugs=new Set();
  for(const p of r.places){
   if(!isObject(p)||p.publicVerified!==true||!safeID(p.id)||places.has(p.id)||!kinds.has(p.kind)||!number(p.lat)||Math.abs(p.lat)>90||!number(p.lng)||Math.abs(p.lng)>180||!source(p.source)||!iso(p.checkedAt)||!clean(p.label)||p.label.length>100||(p.driveGroup!==undefined&&!safeID(p.driveGroup)))return null;
   places.set(p.id,{id:p.id,kind:p.kind,lat:p.lat,lng:p.lng,label:p.label,source:p.source,checkedAt:p.checkedAt,driveGroup:p.driveGroup??null});
  }
  for(const a of r.aliases){
   if(!isObject(a)||!["team","municipality"].includes(a.kind)||!norm(a.value)||!places.has(a.placeId))return null;
   const p=places.get(a.placeId);
   if((a.kind==="team"&&p.kind!=="team-base")||(a.kind==="municipality"&&p.kind!=="municipality"))return null;
   const k=a.kind+"|"+norm(a.value);if(aliases.has(k))return null;aliases.set(k,p);
  }
  for(const e of r.events){
   if(!isObject(e)||!safeID(e.key)||!safeID(e.databaseSlug)||dbSlugs.has(e.databaseSlug)||events.has(e.key)||!places.has(e.placeId)||places.get(e.placeId).kind!=="venue"||!safeID(e.coachId)||!iso(e.start)||!iso(e.end)||Date.parse(e.end)<=Date.parse(e.start)||!source(e.source)||!iso(e.checkedAt)||!["published","confirmed","scheduled","open","registration_open"].includes(e.expectedState))return null;
   dbSlugs.add(e.databaseSlug);events.set(e.key,{key:e.key,databaseSlug:e.databaseSlug,venue:places.get(e.placeId),coachId:e.coachId,start:e.start,end:e.end,expectedState:e.expectedState,source:e.source,checkedAt:e.checkedAt});
  }
  return {places,aliases,events};
 }catch{return null;}
}
function exactAnswer(row,label){
 if(!label||!isObject(row.answers))return "";
 const match=Object.values(row.answers).filter(a=>isObject(a)&&a.text===label);
 return match.length===1?match[0].answer:"";
}
export function parseFormRows(formId,rows,registry){
 if(!Array.isArray(rows)||rows.length>20000)return null;
 const spec=teamForms.find(f=>f.id===formId);
 if(!spec&&formId!==hostFormID)return null;
 const seen=new Set(),out=[];
 for(const row of rows){
  if(!isObject(row)||!safeID(row.id)||row.form_id!==formId||seen.has(row.id)||typeof row.status!=="string")return null;
  seen.add(row.id);
  if(row.status!=="ACTIVE")continue;
  const host=formId===hostFormID;
  const city=exactAnswer(row,"活動拠点の都道府県・市区町村（任意）");
  const region=clean(city)||exactAnswer(row,host?"都道府県・地域":spec.region);
  const team=exactAnswer(row,host?"チーム・団体名":spec.team);
  const base=registry?.aliases.get("team|"+norm(team))??registry?.aliases.get("municipality|"+norm(region))??null;
  // No free-text address or applicant name/contact exits this parser.
  const dateAnswer=host?exactAnswer(row,"開催希望日（2027年1月〜6月・日本時間）"):"";
  const candidateDates=[];
  for(const value of (Array.isArray(dateAnswer)?dateAnswer:[dateAnswer])){
   const m=clean(value).match(/^(\d{4})年(\d{1,2})月(\d{1,2})日(?:（[月火水木金土日]）)?$/);
   if(m){const d=m[1]+"-"+m[2].padStart(2,"0")+"-"+m[3].padStart(2,"0");if(Number.isFinite(Date.parse(d+"T00:00:00Z"))&&new Date(d+"T00:00:00Z").toISOString().slice(0,10)===d&&!candidateDates.includes(d))candidateDates.push(d);}
  }
  out.push({id:formId+"-"+row.id,eventId:host?null:spec.event,status:"applied",base,candidateDate:candidateDates[0]??null,candidateDates});
 }
 return out;
}

export function reconcileEvents(rows,registry){
 if(!Array.isArray(rows)||!registry)return {events:[],unverified:registry?.events.size??null};
 const events=[];let unverified=0;
 for(const e of registry.events.values()){
  const matches=rows.filter(r=>r&&r.slug===e.databaseSlug);
  if(matches.length!==1){unverified++;continue;}
  const row=matches[0];
  if(row.status!==e.expectedState||!iso(row.date)||!iso(row.endDate)||Date.parse(row.date)!==Date.parse(e.start)||Date.parse(row.endDate)!==Date.parse(e.end)){unverified++;continue;}
  events.push({id:e.key,status:"confirmed",coachId:e.coachId,start:e.start,end:e.end,venue:e.venue});
 }
 return {events,unverified};
}
export function verifiedRouteEvidence(raw,registry,now){
 if(!registry||!iso(now))return [];
 try{
 const rows=typeof raw==="string"?JSON.parse(raw):raw;
 if(!Array.isArray(rows)||rows.length>2000)return [];
 return rows.filter(r=>isObject(r)&&registry.places.has(r.from)&&registry.places.has(r.to)&&r.mode==="driving"&&source(r.source)&&iso(r.checkedAt)&&Date.parse(r.checkedAt)<=Date.parse(now)&&Date.parse(now)-Date.parse(r.checkedAt)<=7*86400000&&number(r.km)&&r.km>=0&&number(r.minutes)&&r.minutes>=0);
 }catch{return [];}
}
export function candidateReview(request,events,routes,coachId){
 const empty={before:null,after:null,beforeEvent:null,afterEvent:null,extraKm:null,extraMinutes:null};
 if(!request?.candidateDate||!coachId)return {...empty,status:"review",reason:"候補日・担当の確認が必要"};
 const list=events.filter(e=>e.coachId===coachId).sort((a,b)=>Date.parse(a.start)-Date.parse(b.start));
 const d=request.candidateDate;
 if(list.some(e=>dateJst(e.start)<=d&&dateJst(e.end)>=d))return {...empty,status:"hold",reason:"同日に既存開催あり"};
 if(!request.base)return {...empty,status:"review",reason:"活動拠点の確認が必要"};
 const previous=list.filter(e=>dateJst(e.end)<d).at(-1),next=list.find(e=>dateJst(e.start)>d);
 const before=previous?routeLeg(previous.venue,request.base,routes):null;
 const after=next?routeLeg(request.base,next.venue,routes):null;
 const delta=previous&&next?insertionDelta(previous.venue,request.base,next.venue,routes):null;
 return {status:"review",reason:"活動拠点基準の参考比較。会場・時間・担当合意は未確定",before,after,beforeEvent:previous?.id??null,afterEvent:next?.id??null,extraKm:delta?.extraKm??null,extraMinutes:delta?.extraMinutes??null};
}
export function estimateFuelCost(km,kmPerLitre,yenPerLitre){
 if(!number(km)||km<0||!number(kmPerLitre)||kmPerLitre<=0||!number(yenPerLitre)||yenPerLitre<=0)return null;
 const yen=Math.ceil(km/kmPerLitre*yenPerLitre);return Number.isSafeInteger(yen)?yen:null;
}
export function buildTravelReport({events=[],teamRows=[],hostRows=[],routes=[],bufferMinutes=null,coachId=null,windowStart=null,windowEnd=null}={}){
 const result=clinicTravel({events,teams:teamRows,routes,bufferMinutes});
 const conflicts=[];
 for(let i=0;i<events.length;i++)for(let j=i+1;j<events.length;j++){
  const a=events[i],b=events[j];
  if(a.coachId===b.coachId&&Date.parse(a.start)<Date.parse(b.end)&&Date.parse(b.start)<Date.parse(a.end))conflicts.push({from:a.id,to:b.id});
 }
 const candidates=hostRows.flatMap(r=>{
  const reviews=(r.candidateDates?.length?r.candidateDates:[null]).map(date=>({requestId:r.id,date,place:r.base?.label??null,...((date&&windowStart&&windowEnd&&(date<windowStart||date>=windowEnd))?{status:"review",reason:"90日間の自動確認対象外",before:null,after:null,beforeEvent:null,afterEvent:null,extraKm:null,extraMinutes:null}:candidateReview({...r,candidateDate:date},events,routes,coachId))}));
  // Compare only within one application; all results remain proposals, not available dates.
  return reviews.sort((a,b)=>Number(a.status==="hold")-Number(b.status==="hold")||(a.extraKm??Infinity)-(b.extraKm??Infinity)||String(a.date).localeCompare(String(b.date)));
 });
 return {...result,conflicts,candidates};
}

export function requiredPairs(events,teamRows,hostRows,coachId){
 const pairs=[],seen=new Set();
 const push=(a,b)=>{if(!a||!b)return;const k=a.id+"|"+b.id;if(!seen.has(k)){seen.add(k);pairs.push({from:a.id,to:b.id});}};
 for(const id of new Set(events.map(e=>e.coachId))){
  const list=events.filter(e=>e.coachId===id).sort((a,b)=>Date.parse(a.start)-Date.parse(b.start));
  for(let i=1;i<list.length;i++)push(list[i-1].venue,list[i].venue);
 }
 for(const t of teamRows)push(t.base,events.find(e=>e.id===t.eventId)?.venue);
 if(coachId){
  const list=events.filter(e=>e.coachId===coachId).sort((a,b)=>Date.parse(a.start)-Date.parse(b.start));
  for(const h of hostRows)for(const d of h.candidateDates??[]){
   if(list.some(e=>dateJst(e.start)<=d&&dateJst(e.end)>=d))continue;
   const previous=list.filter(e=>dateJst(e.end)<d).at(-1),next=list.find(e=>dateJst(e.start)>d);
   push(previous?.venue,h.base);push(h.base,next?.venue);push(previous?.venue,next?.venue);
  }
 }
 return pairs;
}
