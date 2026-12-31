import {ChinaIntegratedClinic,chinaIntegratedMetadata} from "@/components/china-integrated-clinic";
export const dynamic="force-dynamic";
export const metadata=chinaIntegratedMetadata("sc");
export default function Page(){return <ChinaIntegratedClinic eventKey="sc"/>}
