// Server-side only adapter; never invoke from a public page or from an unapproved job.
// Google Routes REST v2: https://developers.google.com/maps/documentation/routes/reference/rest/v2/TopLevel/computeRoutes
const URL="https://routes.googleapis.com/directions/v2:computeRoutes";
const mask="routes.distanceMeters,routes.duration";
const coord=p=>p&&Number.isFinite(p.lat)&&Math.abs(p.lat)<=90&&Number.isFinite(p.lng)&&Math.abs(p.lng)<=180;
const source="https://developers.google.com/maps/documentation/routes/reference/rest/v2/TopLevel/computeRoutes";
const sec=s=>typeof s==="string"&&/^\d+(?:\.\d{1,9})?s$/.test(s)?Number(s.slice(0,-1)):null;
const waypoint=p=>({location:{latLng:{latitude:p.lat,longitude:p.lng}}});
export async function calculateDrivingEvidence({registry,pairs=[],known=[],approval=false,quotaConfirmed=false,key="",limit=0,now,fetcher=fetch}={}){
 const eligible=approval===true&&quotaConfirmed===true&&typeof key==="string"&&key.length>0&&Number.isInteger(limit)&&limit>0&&limit<=12;
 if(!eligible||!registry||!Array.isArray(pairs)||!Array.isArray(known)||typeof now!=="string"||!Number.isFinite(Date.parse(now)))return {routes:[],requested:0,status:"not_enabled"};
 const seen=new Set(known.map(r=>r.from+"|"+r.to));
 const selected=[];let skipped=0;
 for(const pair of pairs){
  const a=registry.places.get(pair?.from),b=registry.places.get(pair?.to),id=pair?.from+"|"+pair?.to;
  // Never send ambiguous geography, private locations, or island-to-island travel to a driving-only provider.
  if(!a||!b||!coord(a)||!coord(b)||!a.driveGroup||a.driveGroup!==b.driveGroup){skipped++;continue;}
  if(seen.has(id))continue;seen.add(id);
  if(a.id===b.id)continue;
  if(selected.length>=limit){skipped++;continue;}
  selected.push([a,b]);
 }
 const routes=[];let failed=0;
 for(const [a,b] of selected){
  try{
   const res=await fetcher(URL,{method:"POST",headers:{"Content-Type":"application/json","X-Goog-Api-Key":key,"X-Goog-FieldMask":mask},body:JSON.stringify({origin:waypoint(a),destination:waypoint(b),travelMode:"DRIVE",routingPreference:"TRAFFIC_UNAWARE",computeAlternativeRoutes:false,routeModifiers:{avoidFerries:true}}),redirect:"error",cache:"no-store",signal:AbortSignal.timeout(5000)});
   if(!res.ok)throw Error("route_failed");
   const data=await res.json();const r=Array.isArray(data.routes)&&data.routes.length===1?data.routes[0]:null;
   const duration=sec(r?.duration);
   if(!r||!Number.isSafeInteger(r.distanceMeters)||r.distanceMeters<=0||duration===null||!Number.isFinite(duration)||duration<=0)throw Error("route_invalid");
   routes.push({from:a.id,to:b.id,mode:"driving",source,checkedAt:now,km:r.distanceMeters/1000,minutes:Math.ceil(duration/60)});
  }catch{failed++;} // No keys, raw response, submitted addresses or request bodies are logged.
 }
 return {routes,requested:selected.length,failed,skipped,status:failed||skipped?"partial":selected.length?"estimated":"no_eligible_pairs"};
}
