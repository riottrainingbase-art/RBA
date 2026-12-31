import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaGuideGrowth, MEDIA_BRAND } from "@/components/ikusei-media";

// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_04_GROWTH.md
export const metadata: Metadata = {
  title: { absolute: `ケガと成長——成長期の体との付き合い方｜${MEDIA_BRAND}` },
  description:
    "IOCの青少年育成の合意声明に基づき、成熟の差、早期専門化のリスク、家庭で見ておきたいサイン、休む日の意味を書く。今の順位は、才能の順位ではない。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/guide-growth" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <MediaGuideGrowth />
    </SiteFrame>
  );
}
