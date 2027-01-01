import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldTaiwanCn, MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// World desk profile #1 — Taiwan, Simplified Chinese edition.
// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_01_TAIWAN_CN.md
// A Traditional Chinese edition for Taiwan readers is staged at
// /zh-tw/media/world-taiwan.
export const metadata: Metadata = {
  title: { absolute: `世界青训图景① 台湾——学校联赛能坐满体育馆的地方｜${MEDIA_BRAND_CN}` },
  description:
    "与日本结构最接近的国家。体育班把专任教练配置与训练上限写入法规，学校联赛的教练被要求持有执照，联赛成绩直通升学优待。用同一套项目，量台湾的青训。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/world-taiwan" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界青训图景① 台湾——学校联赛能坐满体育馆的地方",
    description: "体育班、教练执照与升学优待——学校内部专业化的完成形态。",
    url: "https://riotbasketballacademy.com/zh-cn/media/world-taiwan",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function MediaWorldTaiwanCnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaWorldTaiwanCn />
    </SiteFrame>
  );
}
