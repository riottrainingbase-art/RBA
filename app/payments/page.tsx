import { pageMetadata } from "@/components/page-metadata";
import { SimpleEnglishPayments } from "@/components/simple-english-entry";
export const dynamic="force-dynamic";
export const metadata=pageMetadata("en","payments");
export default function Page(){return <SimpleEnglishPayments/>}