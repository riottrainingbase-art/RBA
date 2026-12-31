import {ChinaLocalService,chinaServiceMetadata} from "@/components/china-local-services";
export const metadata=chinaServiceMetadata("u12","zh-tw");
export default function Page(){return <ChinaLocalService service="u12" locale="zh-tw"/>}
