import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaNbaArticleCn, MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// NBA pillar, Simplified Chinese edition #1. Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/NBA_QUESTION_01_CN.md
export const metadata: Metadata = {
  title: { absolute: `日本能培养出NBA球员吗——土壤与现状之间｜${MEDIA_BRAND_CN}` },
  description:
    "从58万人的土壤里，走出了八村垒与河村勇辉。那么，为什么没有更多？用655人的细与连接的数字，指出落差的所在。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/nba-question" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "日本能培养出NBA球员吗——土壤与现状之间",
    description: "把土壤的数字与顶点的数字并排摆出来回答。",
    url: "https://riotbasketballacademy.com/zh-cn/media/nba-question",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function MediaNbaCnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaNbaArticleCn />
    </SiteFrame>
  );
}
