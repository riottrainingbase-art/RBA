import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldChinaCn } from "@/components/ikusei-media-cn-world";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-world.tsx.
export const metadata: Metadata = {
  title: { absolute: `世界青训图景④ 中国——体校与学院并行的巨大青训圈｜${MEDIA_BRAND_CN}` },
  description:
    "体校与民间学院并行的青训圈。2027年2月11日到16日，深圳的青少年球队来日本交流。注册总数未确认，本文如实写明。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/world-china" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界青训图景④ 中国——体校与学院并行的巨大青训圈",
    description: "体校与学院并行的巨大青训圈，与日本的接点。",
    url: "https://riotbasketballacademy.com/zh-cn/media/world-china",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaWorldChinaCn />
    </SiteFrame>
  );
}
