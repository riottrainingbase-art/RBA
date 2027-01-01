import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldKoreaCn } from "@/components/ikusei-media-cn-world";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-world.tsx.
export const metadata: Metadata = {
  title: { absolute: `世界青训图景③ 韩国——学校型未变，先一步经历了向社区转移的邻国｜${MEDIA_BRAND_CN}` },
  description:
    "学校社团的结构与日本相近，向社区俱乐部的转移却先走了一步。RBA的韩国临床教学定于2027年在首尔／京畿一带举行。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/world-korea" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界青训图景③ 韩国——学校型未变，先一步经历了向社区转移的邻国",
    description: "先一步经历了向社区转移的邻国——韩国。",
    url: "https://riotbasketballacademy.com/zh-cn/media/world-korea",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaWorldKoreaCn />
    </SiteFrame>
  );
}
