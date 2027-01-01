import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPosition02ArticleCn, MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Data article series 「当前位置」 #2 — the university level,
// Simplified Chinese edition.
// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/UNIVERSITY_01_CN.md
// Japanese edition: /ja/media/position-02.
export const metadata: Metadata = {
  title: { absolute: `当前位置②——大学篮球，成了“中转站”吗｜${MEDIA_BRAND_CN}` },
  description:
    "注册651支球队，JBA注册“大学”类别12,315人。特别指定球员与B.LEAGUE选秀，让大学开始成为中转站。但那份变化的“量”，用公开数据量不出来。用制度与数字来确认。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/position-02" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "当前位置②——大学篮球，成了“中转站”吗",
    description: "651支球队与1.2万人。制度正在成为中转站。数字，还没有跟上。",
    url: "https://riotbasketballacademy.com/zh-cn/media/position-02",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function MediaPosition02CnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaPosition02ArticleCn />
    </SiteFrame>
  );
}
