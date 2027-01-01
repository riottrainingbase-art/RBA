import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaHomeCn, MEDIA_BRAND_CN, MEDIA_TAGLINE_CN } from "@/components/ikusei-media-cn";

// Chinese (Simplified) hub of the media 「成长现场」 (SODATSU GENBA).
// The zh-cn locale had no media section before this page — this hub and the
// article routes under /zh-cn/media/ are new, built on the /ja/media pattern.
export const metadata: Metadata = {
  title: { absolute: `${MEDIA_BRAND_CN}｜追踪篮球青训的媒体` },
  description: `专门追踪日本篮球“青训”的媒体。${MEDIA_TAGLINE_CN}学校社团、社区俱乐部、B联赛青训队、篮球学院——跨越孩子成长的场所，为考虑升学路径的家长与一线教练记录。运营为Riot Basketball Academy（已披露）。`,
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${MEDIA_BRAND_CN}｜追踪篮球青训的媒体`,
    description: `${MEDIA_TAGLINE_CN}专门追踪日本篮球青训的媒体。`,
    url: "https://riotbasketballacademy.com/zh-cn/media",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "website",
  },
};

export default function MediaHomeCnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaHomeCn />
    </SiteFrame>
  );
}
