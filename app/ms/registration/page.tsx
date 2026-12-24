import {LocalizedRegistration,registrationMetadata} from "@/components/localized-registration";
export const dynamic="force-dynamic";
export const metadata=registrationMetadata("ms");
export default function Page(){return <LocalizedRegistration locale="ms"/>;}
