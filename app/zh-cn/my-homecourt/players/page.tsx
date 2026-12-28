import { MyHomecourt } from "@/components/my-homecourt";
import { homecourtRoleMetadata } from "@/components/page-metadata";
export const metadata=homecourtRoleMetadata("zh-cn","players");
export default function Page(){return <MyHomecourt locale="zh-cn" role="players"/>}
