import type { Metadata } from "next";
import { MongolianHub } from "@/components/mongolian-hub";
import { RizehopeJapan2027Localized, rizehopeMetadata } from "@/components/rizehope-japan-2027-localized";

export const metadata: Metadata = rizehopeMetadata("mn");
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <MongolianHub bare>
      <RizehopeJapan2027Localized locale="mn" />
    </MongolianHub>
  );
}
