import { LocalizedNagoClinic, nagoMetadata } from "@/components/localized-nago-clinic";
export const dynamic="force-dynamic";
export const metadata=nagoMetadata("ko");
export default function Page(){return <LocalizedNagoClinic locale="ko"/>}
