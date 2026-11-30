import { pageMetadata } from "@/components/page-metadata";
import { MyHomecourt } from "@/components/my-homecourt";
import { getPublicLandingUser } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
export const metadata=pageMetadata("zh-tw","my-homecourt");
export default async function Page(){const user=await getPublicLandingUser();if(user)redirect("/zh-tw/my-homecourt/app");return <MyHomecourt locale="zh-tw"/>}
