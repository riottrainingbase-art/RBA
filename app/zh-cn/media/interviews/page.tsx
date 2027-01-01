import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaInterviewsCn } from "@/components/ikusei-media-cn";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Coach interview series page, Simplified Chinese edition.
// Full parity with /ja/media/interviews (series structure, closing
// question, selection criteria). No interview has taken place yet;
// per-instalment question sets are staged as Japanese article templates.
export const metadata: Metadata = {
  title: { absolute: `教练访谈｜${MEDIA_BRAND_CN}` },
  description:
    "向立场不同的4位教练提问的连载：公立初中的社团活动顾问、B联赛青训队主教练、社区俱乐部代表、高中教练。问的不是正确答案，而是判断与约束。每篇的收尾问题都相同。采访准备中，受访者尚未确定。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/interviews" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "教练访谈",
    description: "向立场不同的4位教练，问判断与约束。选定的标准先行公开。",
    url: "https://riotbasketballacademy.com/zh-cn/media/interviews",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "website",
  },
};

export default function InterviewsCnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaInterviewsCn />
    </SiteFrame>
  );
}
