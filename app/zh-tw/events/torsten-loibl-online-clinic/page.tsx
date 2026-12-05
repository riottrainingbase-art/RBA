import { pageMetadata } from "@/components/page-metadata";
export const metadata = pageMetadata("zh-tw","events/torsten-loibl-online-clinic");
import { LocalizedTorsten } from "@/components/localized-torsten";
export const dynamic="force-dynamic";
export default function Page(){return <LocalizedTorsten locale="zh-tw"/>}
