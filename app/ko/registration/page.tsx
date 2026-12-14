import {LocalizedRegistration,registrationMetadata} from "@/components/localized-registration";
export const dynamic="force-dynamic";
export const metadata=registrationMetadata("ko");
export default function Page(){return <LocalizedRegistration locale="ko"/>;}
