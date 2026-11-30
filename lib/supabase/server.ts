import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient(){
  const store=await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {cookies:{
      getAll:()=>store.getAll(),
      setAll(values){try{values.forEach(({name,value,options})=>store.set(name,value,options));}catch{/* Server Components cannot always write cookies. */}}
    }}
  );
}

/** Public landing pages only: optional session discovery. Never use this as an
 * authorization check for member data, payments or protected routes. */
export async function getPublicLandingUser(){
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)return null;
  try{
    const supabase=await createClient();
    const {data,error}=await supabase.auth.getUser();
    return error?null:data.user??null;
  }catch{return null;}
}
