import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaGuideGrowth, MEDIA_BRAND } from "@/components/ikusei-media";

// Parent guide ④ growth & injury. Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_04_GROWTH.md
// Route already exists on preview-rba / production; included in this staging
// tree so the release package is complete in one place.
export const metadata: Metadata = {
  title: { absolute: `ケガと成長——成長期の体との付き合い方｜${MEDIA_BRAND}` },
  description:
    "育成年代の保護者へ。IOCの合意声明をもとに、成熟の差と「休む日」の意味を書きます。今の順位は、才能の順位ではありません。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/guide-growth" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "ケガと成長——成長期の体との付き合い方",
    description: "成熟の差と「休む日」の意味。保護者への解説④。",
    url: "https://riotbasketballacademy.com/ja/media/guide-growth",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaGuideGrowthPage() {
  return (
    <SiteFrame locale="ja">
      <MediaGuideGrowth />
    </SiteFrame>
  );
}
