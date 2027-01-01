import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPrefecture01ArticleCn } from "@/components/ikusei-media-cn-survey";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-survey.tsx.
export const metadata: Metadata = {
  title: { absolute: `各县迷你篮球事情① 静冈县——每年都公布注册数的县｜${MEDIA_BRAND_CN}` },
  description:
    "213支球队、4,390人，按男女公布，并与上一年度的217支球队并排。减少的年份也不藏的县，静冈。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/prefecture-01" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "各县迷你篮球事情① 静冈县——每年都公布注册数的县",
    description: "每年都公布注册数的县——静冈县。减少的年份也不藏。",
    url: "https://riotbasketballacademy.com/zh-cn/media/prefecture-01",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaPrefecture01ArticleCn />
    </SiteFrame>
  );
}
