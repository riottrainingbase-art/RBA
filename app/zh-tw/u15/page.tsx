import {ChinaLocalService,chinaServiceMetadata} from "@/components/china-local-services";
export const metadata=chinaServiceMetadata("u15","zh-tw");
export default function Page(){return <ChinaLocalService service="u15" locale="zh-tw"/>}
