export const dynamic = "force-dynamic";
import { pageMetadata } from "@/components/page-metadata";
export const metadata = pageMetadata("en","schedule");
import { SimpleEnglishSchedule } from "@/components/simple-english-entry";
export default function Page(){return <SimpleEnglishSchedule/>}
