import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPrefecture02ArticleCn } from "@/components/ikusei-media-cn-survey";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-survey.tsx.
export const metadata: Metadata = {
  title: { absolute: `各县迷你篮球事情② 新泻县——“一年减少90支球队”这个数字｜${MEDIA_BRAND_CN}` },
  description:
    "256支球队到166支球队。两个数字都是4月上旬的加盟数。带着这个留保，读新泻的数字。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/prefecture-02" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "各县迷你篮球事情② 新泻县——“一年减少90支球队”这个数字",
    description: "“一年减少90支球队”——带着留保读这个数字。",
    url: "https://riotbasketballacademy.com/zh-cn/media/prefecture-02",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaPrefecture02ArticleCn />
    </SiteFrame>
  );
}
