import "server-only";
import {createClient} from "@supabase/supabase-js";

export function sagaAdmin(){
  const url=process.env.SAGA_SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SAGA_SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key)return null;
  try{if(new URL(url).hostname!=="ctngdzzorhzpdxswahzl.supabase.co")return null;}catch{return null;}
  return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
}
