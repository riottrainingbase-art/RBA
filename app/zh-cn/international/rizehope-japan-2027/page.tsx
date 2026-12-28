import type { Metadata } from "next";
import { SimplifiedChineseHub } from "@/components/simplified-chinese-hub";
import { RizehopeJapan2027Localized, rizehopeMetadata } from "@/components/rizehope-japan-2027-localized";

export const metadata: Metadata = rizehopeMetadata("zh-cn");
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <SimplifiedChineseHub bare>
      <RizehopeJapan2027Localized locale="zh-cn" />
    </SimplifiedChineseHub>
  );
}
