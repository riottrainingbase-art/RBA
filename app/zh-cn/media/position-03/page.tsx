import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPosition03ArticleCn } from "@/components/ikusei-media-cn-survey";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-survey.tsx.
export const metadata: Metadata = {
  title: { absolute: `当前位置③——U12的地基，还没有被数清｜${MEDIA_BRAND_CN}` },
  description:
    "47个县里，公布U12注册数的只有5个县。神奈川11,501人、静冈4,390人。向社区转移的官方提及是零。地基还没有被数清。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/position-03" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "当前位置③——U12的地基，还没有被数清",
    description: "47个县里，公布U12注册数的只有5个县。地基还没有被数清。",
    url: "https://riotbasketballacademy.com/zh-cn/media/position-03",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaPosition03ArticleCn />
    </SiteFrame>
  );
}
