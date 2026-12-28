import { pageMetadata } from "@/components/page-metadata";
import { AudiencePage } from "@/components/audience-page";
export const metadata=pageMetadata("zh-cn","families");
export default function Page(){return <AudiencePage locale="zh-cn" kind="families"/>}
