import {LocalizedRegistration,registrationMetadata} from "@/components/localized-registration";
export const dynamic="force-dynamic";
export const metadata=registrationMetadata("zh-cn");
export default function Page(){return <LocalizedRegistration locale="zh-cn"/>;}
