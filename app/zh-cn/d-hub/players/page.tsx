import {LocalizedDHubPublic,dhubPublicMetadata} from "@/components/localized-dhub-public";
export const metadata=dhubPublicMetadata("zh-cn","players");
export default function Page(){return <LocalizedDHubPublic locale="zh-cn" kind="players"/>;}
