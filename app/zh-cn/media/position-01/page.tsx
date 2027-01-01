import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPositionArticleCn, MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Data article series 「当前位置」 #1, Simplified Chinese edition.
// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/DATA_POSITION_01_CN.md
export const metadata: Metadata = {
  title: { absolute: `当前位置①——用世界的尺度，衡量日本的青训｜${MEDIA_BRAND_CN}` },
  description:
    "58万人的地基，与B联赛青训队、俱乐部一侧仅655人的细。平均身高192厘米站上世界舞台的2023年日本队。用数字而不是赞美，标出日本青训现在的位置。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/position-01" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "当前位置①——用世界的尺度，衡量日本的青训",
    description: "58万人的地基，与655人的细。日本的青训，在世界上的什么位置？",
    url: "https://riotbasketballacademy.com/zh-cn/media/position-01",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function MediaPositionCnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaPositionArticleCn />
    </SiteFrame>
  );
}
