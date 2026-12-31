import {ChinaIntegratedClinic,chinaIntegratedMetadata} from "@/components/china-integrated-clinic";
export const dynamic="force-dynamic";
export const metadata=chinaIntegratedMetadata("sendai");
export default function Page(){return <ChinaIntegratedClinic eventKey="sendai"/>}
