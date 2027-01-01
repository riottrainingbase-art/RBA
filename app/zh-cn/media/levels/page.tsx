import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { LevelsHomeCn } from "@/components/ikusei-levels-cn";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Levels desk index, Simplified Chinese edition — 成长现场「分年龄层级」.
// Full parity with /ja/media/levels. Governing doc: LEVEL_MAP.md in
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/.
export const metadata: Metadata = {
  title: { absolute: `分年龄层级——梯子的全图｜${MEDIA_BRAND_CN}` },
  description:
    "U12（迷你篮球）、U15（中学·俱乐部）、U18（高中·B联赛青训）、大学、出口（B.LEAGUE·国家队·海外）。把日本青训全部层级的结构、数字与世界的尺子（FIBA的结果与排名）并排放在一起的索引。无法测量的层级，就写无法测量。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/levels" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "分年龄层级——梯子的全图",
    description: "从U12到出口。把每个层级的日本数字与世界相对位置并排放置。",
    url: "https://riotbasketballacademy.com/zh-cn/media/levels",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "website",
  },
};

export default function LevelsHomeCnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <LevelsHomeCn />
    </SiteFrame>
  );
}
