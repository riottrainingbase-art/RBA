import { RegionalProgram, regionalMetadata } from "@/components/regional-program";
export const metadata = regionalMetadata("zh-cn");
export default function Page() { return <RegionalProgram locale="zh-cn" />; }
