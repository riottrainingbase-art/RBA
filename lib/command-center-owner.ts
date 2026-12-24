import "server-only";
import {notFound,redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {commandCenterConfigReady,isCommandCenterOwner,commandCenterOwnerProfile} from "./command-center-owner-policy";
export async function requireCommandCenterOwner(path:"/ja/my-homecourt/app/command-center"|"/ja/my-homecourt/app/command-center/travel"|"/ja/my-homecourt/app/command-center/protocol"){
 const config={enabled:process.env.RBA_COMMAND_CENTER_ENABLED,ownerId:process.env.RBA_COMMAND_CENTER_OWNER_UUID,ownerEmail:process.env.RBA_COMMAND_CENTER_OWNER_EMAIL,projectUrl:process.env.NEXT_PUBLIC_SUPABASE_URL,publishableKey:process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY};
 if(!commandCenterConfigReady(config))notFound();
 const supabase=await createClient();
 const {data:{user},error}=await supabase.auth.getUser();
 if(error||!user)redirect("/ja/my-homecourt/login?next="+encodeURIComponent(path));
 if(!isCommandCenterOwner(config,user))notFound();
 const {data:profile,error:profileError}=await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();
 if(profileError||!commandCenterOwnerProfile(profile?.role))notFound();
}
