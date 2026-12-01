import "server-only";
import {createClient as createAdmin} from "@supabase/supabase-js";
import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
export function rtbDataConfig(){
 if(process.env.RTB_DATA_ENABLED!=="true")return null;
 const url=process.env.RTB_SUPABASE_URL||"",pub=process.env.RTB_SUPABASE_PUBLISHABLE_KEY||"",secret=process.env.RTB_SUPABASE_SECRET_KEY||"";
 try{const u=new URL(url),rba=process.env.NEXT_PUBLIC_SUPABASE_URL;
 if(u.protocol!=="https:"||u.username||u.password||u.port||u.search||u.hash||u.pathname!=="/"||!(/^[a-z0-9]+\.supabase\.co$/.test(u.hostname))||u.hostname==="ctngdzzorhzpdxswahzl.supabase.co"||(rba&&u.origin===new URL(rba).origin)||!pub.startsWith("sb_publishable_")||!secret.startsWith("sb_secret_"))return null;
 return {url:u.origin,pub,secret};
 }catch{return null;}
}
export function rtbDatabase(){const c=rtbDataConfig();return c?createAdmin(c.url,c.secret,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}}):null;}
export async function rtbAuth(){const c=rtbDataConfig();if(!c)return null;const store=await cookies();return createServerClient(c.url,c.pub,{cookieOptions:{name:"rtb-session",path:"/ja/rtb",sameSite:"lax",secure:process.env.NODE_ENV==="production",httpOnly:true},cookies:{getAll:()=>store.getAll(),setAll(values){try{values.forEach(({name,value,options})=>store.set(name,value,options));}catch{/* rendering cannot write cookies; actions can */}}}});}
export async function rtbUser(){try{const client=await rtbAuth();if(!client)return null;const {data,error}=await client.auth.getUser();return !error&&data.user?.email_confirmed_at&&data.user.email?data.user:null;}catch{return null;}}
export async function rtbStaffUser(){const user=await rtbUser();return user?.app_metadata?.rtb_staff===true?user:null;}
export type Slot={id:string;starts_at:string;ends_at:string;coach:string;booked_email?:string|null;booked_by?:string|null;published?:boolean};
export function slotLabel(slot:Slot){return new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"numeric",day:"numeric",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(slot.starts_at));}
export async function availableIntroSlots():Promise<Slot[]>{if(process.env.RTB_INSTANT_INTRO_ENABLED!=="true")return [];try{const db=rtbDatabase();if(!db)return [];const now=Date.now();const {data,error}=await db.from("rtb_intro_slots").select("id,starts_at,ends_at,coach").eq("published",true).is("booked_by",null).gte("starts_at",new Date(now+3600000).toISOString()).lte("starts_at",new Date(now+60*86400000).toISOString()).order("starts_at").limit(60);return error?[]:(data as Slot[]);}catch{return [];}}
