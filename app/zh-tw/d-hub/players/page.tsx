import {LocalizedDHubPublic,dhubPublicMetadata} from "@/components/localized-dhub-public";
export const metadata=dhubPublicMetadata("zh-tw","players");
export default function Page(){return <LocalizedDHubPublic locale="zh-tw" kind="players"/>;}
