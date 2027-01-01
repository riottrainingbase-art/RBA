import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPosition04ArticleCn } from "@/components/ikusei-media-cn-survey";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-survey.tsx.
export const metadata: Metadata = {
  title: { absolute: `当前位置④——比赛变多了，县预选赛却没有直播｜${MEDIA_BRAND_CN}` },
  description:
    "联赛化推进到约30个县，全国大赛144场全场直播，县预选赛的Basket LIVE直播告知却是零。在播的，是本地电视台与协会自己。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/position-04" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "当前位置④——比赛变多了，县预选赛却没有直播",
    description: "比赛变多了，县预选赛却没有直播。在播的，是本地。",
    url: "https://riotbasketballacademy.com/zh-cn/media/position-04",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaPosition04ArticleCn />
    </SiteFrame>
  );
}
