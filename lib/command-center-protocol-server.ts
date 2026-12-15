import "server-only";
import {miyagiAdmin} from "@/lib/miyagi-united-server";
import {rtbDataConfig,rtbDatabase} from "@/app/ja/rtb/data";
import {buildProtocolOverview,readProtocolCounts,summarizeProtocolSources,type CountReader} from "./command-center-protocol";
/** Existing clients only; never create/modify grants or expose keys, IDs or row bodies. */
export async function loadProtocolCoverage(){
 if(process.env.RBA_COMMAND_CENTER_ENABLED!=="true")throw Error("command_center_disabled");
 const startedAt=new Date().toISOString();
 const rba=miyagiAdmin();
 const rtbConfig=rtbDataConfig();
 // Exact dedicated RTB project, never use the RBA client as a fallback.
 const rtb=rtbConfig?.url==="https://hehdpmirvedudejzcuih.supabase.co"?rtbDatabase():null;
 const deadline=AbortSignal.timeout(8500);
 const reader=(db:NonNullable<ReturnType<typeof miyagiAdmin>>):CountReader=>async table=>{
  if(deadline.aborted)return null;
  const {count,error}=await db.from(table).select("*",{count:"exact",head:true}).abortSignal(AbortSignal.any([deadline,AbortSignal.timeout(3500)]));
  return error?null:count;
 };
 // RTB and RBA clients are independently verified by the existing server helpers.
 const results=await readProtocolCounts({...(rba?{RBA:reader(rba)}:{}),...(rtb?{RTB:reader(rtb)}:{})});
 return {startedAt,completedAt:new Date().toISOString(),areas:buildProtocolOverview(results),sources:summarizeProtocolSources(results)};
}
