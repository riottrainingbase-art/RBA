import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeJapan2027Localized, rizehopeMetadata } from "@/components/rizehope-japan-2027-localized";

export const metadata: Metadata = rizehopeMetadata("zh-tw");
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <SiteFrame locale="zh-tw">
      <RizehopeJapan2027Localized locale="zh-tw" />
    </SiteFrame>
  );
}
