import {ChinaLocalService,chinaServiceMetadata} from "@/components/china-local-services";
export const metadata=chinaServiceMetadata("rtb","zh-tw");
export default function Page(){return <ChinaLocalService service="rtb" locale="zh-tw"/>}
