import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaHomeTw, MEDIA_BRAND_TW, MEDIA_TAGLINE_TW } from "@/components/ikusei-media-tw";

// Chinese (Traditional) hub of the media 「成長現場」 (SODATSU GENBA).
// The zh-tw locale had no media section before this page — this hub and the
// Taiwan profile route under /zh-tw/media/ are new, built on the /ja/media
// pattern. Further articles live in the Simplified edition (/zh-cn/media).
export const metadata: Metadata = {
  title: { absolute: `${MEDIA_BRAND_TW}｜追蹤籃球青訓的媒體` },
  description: `專門追蹤日本籃球「青訓」的媒體。${MEDIA_TAGLINE_TW}學校社團、社區俱樂部、B聯賽青訓隊、籃球學院——跨越孩子成長的場所，為考慮升學路徑的家長與一線教練紀錄。營運為Riot Basketball Academy（已披露）。`,
  alternates: { canonical: "https://riotbasketballacademy.com/zh-tw/media" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${MEDIA_BRAND_TW}｜追蹤籃球青訓的媒體`,
    description: `${MEDIA_TAGLINE_TW}專門追蹤日本籃球青訓的媒體。`,
    url: "https://riotbasketballacademy.com/zh-tw/media",
    siteName: "Riot Basketball Academy",
    locale: "zh_TW",
    type: "website",
  },
};

export default function MediaHomeTwPage() {
  return (
    <SiteFrame locale="zh-tw">
      <MediaHomeTw />
    </SiteFrame>
  );
}
