import { NextResponse } from "next/server";
import { createClient as createAdmin } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { validateOverseasIntake } from "@/lib/overseas-intake";

export const dynamic="force-dynamic";
const headers={"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"};
function response(code:string,status:number){return NextResponse.json({code},{status,headers});}
export async function GET(){return response("method_not_allowed",405);}
export async function POST(request:Request){
 // Fail closed until legacy intake reconciliation, schema review and release approval.
 if(process.env.RBA_OVERSEAS_INTAKE_ENABLED!=="true")return response("not_available",503);
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 try{
  if(!url||!key||new URL(url).hostname!=="ctngdzzorhzpdxswahzl.supabase.co")return response("not_available",503);
  const origin=request.headers.get("origin");
  if(!origin||new URL(origin).origin!==new URL(request.url).origin)return response("invalid_origin",403);
 }catch{return response("invalid_origin",403);}
 if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return response("invalid_input",400);
 const reader=request.body?.getReader();
 if(!reader)return response("invalid_input",400);
 const chunks:Uint8Array[]=[];let size=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096){await reader.cancel();return response("invalid_input",413)}chunks.push(value)}}
 catch{return response("invalid_input",400)}
 const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}
 let value:unknown;try{value=JSON.parse(new TextDecoder().decode(bytes))}catch{return response("invalid_input",400)}
 const data=validateOverseasIntake(value);
 if(!data)return response("invalid_input",400);
 try{
  const auth=await createClient();const {data:{user},error}=await auth.auth.getUser();
  if(error||!user||user.is_anonymous||!user.email||!user.email_confirmed_at)return response("login_required",401);
  const admin=createAdmin(url!,key!,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data:result,error:dbError}=await admin.rpc("rba_overseas_register_interest_v1",{
   p_user:user.id,p_email:user.email.trim().toLowerCase(),p_programme:data.programme,p_role:data.role,p_age:data.age,p_count:data.count,p_month:data.month||null,p_locale:data.locale,p_consent:data.consentVersion
  });
  if(dbError)return response("not_available",503);
  if(result==="closed")return response("not_available",503);
  // Same response for first receipt, duplicate account/email, and legacy source.
  // Do not reveal another person's record or generate an external notification.
  if(result==="received"||result==="existing")return response("received_or_existing",200);
  return response("not_available",503);
 }catch{return response("not_available",503);}
}
