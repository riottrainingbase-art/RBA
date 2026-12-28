import { MyHomecourt } from "@/components/my-homecourt";
import { homecourtRoleMetadata } from "@/components/page-metadata";
export const metadata=homecourtRoleMetadata("zh-cn","coaches");
export default function Page(){return <MyHomecourt locale="zh-cn" role="coaches"/>}
