import { pageMetadata } from "@/components/page-metadata";
export const metadata = pageMetadata("zh-cn","asia");
import { LocalizedCorePage } from "@/components/localized-core-page";
export default function Page(){return <LocalizedCorePage locale="zh-cn" kind="asia"/>}
