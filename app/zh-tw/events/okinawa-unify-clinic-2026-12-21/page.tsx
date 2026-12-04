import { LocalizedNagoClinic, nagoMetadata } from "@/components/localized-nago-clinic";
export const dynamic="force-dynamic";
export const metadata=nagoMetadata("zh-tw");
export default function Page(){return <LocalizedNagoClinic locale="zh-tw"/>}
