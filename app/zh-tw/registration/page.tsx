import {LocalizedRegistration,registrationMetadata} from "@/components/localized-registration";
export const dynamic="force-dynamic";
export const metadata=registrationMetadata("zh-tw");
export default function Page(){return <LocalizedRegistration locale="zh-tw"/>;}
