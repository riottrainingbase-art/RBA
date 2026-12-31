import {ChinaLocalService,chinaServiceMetadata} from "@/components/china-local-services";
export const metadata=chinaServiceMetadata("gream","zh-tw");
export default function Page(){return <ChinaLocalService service="gream" locale="zh-tw"/>}
