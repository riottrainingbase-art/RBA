import {LocalizedDHubPublic,dhubPublicMetadata} from "@/components/localized-dhub-public";
export const metadata=dhubPublicMetadata("ko","players");
export default function Page(){return <LocalizedDHubPublic locale="ko" kind="players"/>;}
