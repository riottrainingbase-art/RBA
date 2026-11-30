import { pageMetadata } from "@/components/page-metadata";
import { MyHomecourt } from "@/components/my-homecourt";
import { getPublicLandingUser } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
export const metadata=pageMetadata("ko","my-homecourt");
export default async function Page(){const user=await getPublicLandingUser();if(user)redirect("/ko/my-homecourt/app");return <MyHomecourt locale="ko"/>}
