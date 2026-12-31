import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaGuideTransition, MEDIA_BRAND } from "@/components/ikusei-media";

// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_03_TRANSITION.md
export const metadata: Metadata = {
  title: { absolute: `地域移行——2026年から、部活はどう変わるのか｜${MEDIA_BRAND}` },
  description:
    "2026–2031年度の改革実施期間で、部活はどう変わるのか。決まっていることと、まだ決まっていないことを切り分け、時系列で整理する。保護者が今できることも。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/guide-transition" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <MediaGuideTransition />
    </SiteFrame>
  );
}
