import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldGermanyCn, MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// World desk profile #2 — Germany, Simplified Chinese edition.
// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_02_GERMANY_CN.md
export const metadata: Metadata = {
  title: { absolute: `世界青训图景② 德国——不是学校，而是俱乐部在培养｜${MEDIA_BRAND_CN}` },
  description:
    "DBB会员288,444人，2,123个由志愿者撑起的俱乐部。入口的宽度由俱乐部的数量担保，质量由资格制度担保。由俱乐部培养人的国家，与日本正好相反的分工。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/world-germany" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界青训图景② 德国——不是学校，而是俱乐部在培养",
    description: "资格的阶梯，与对职业俱乐部的青训义务——德国的答案。",
    url: "https://riotbasketballacademy.com/zh-cn/media/world-germany",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function MediaWorldGermanyCnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaWorldGermanyCn />
    </SiteFrame>
  );
}
