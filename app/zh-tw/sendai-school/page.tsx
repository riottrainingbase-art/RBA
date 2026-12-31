import {ChinaLocalService,chinaServiceMetadata} from "@/components/china-local-services";
export const metadata=chinaServiceMetadata("sendai-school","zh-tw");
export default function Page(){return <ChinaLocalService service="sendai-school" locale="zh-tw"/>}
