import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldTaiwanTw, MEDIA_BRAND_TW } from "@/components/ikusei-media-tw";

// World desk profile #1 — Taiwan, Traditional Chinese edition for Taiwan
// readers (Taiwan vocabulary, not a character conversion of the Simplified
// edition). Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_01_TAIWAN_TW.md
export const metadata: Metadata = {
  title: { absolute: `世界青訓圖景① 台灣——學校聯賽能坐滿體育館的地方｜${MEDIA_BRAND_TW}` },
  description:
    "與日本結構最接近的國家。體育班把專任教練配置與訓練上限寫入法規，學校聯賽的教練被要求持有執照，聯賽成績直通升學優待。用同一套項目，量台灣的青訓。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-tw/media/world-taiwan" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界青訓圖景① 台灣——學校聯賽能坐滿體育館的地方",
    description: "體育班、教練執照與升學優待——學校內部專業化的完成形態。",
    url: "https://riotbasketballacademy.com/zh-tw/media/world-taiwan",
    siteName: "Riot Basketball Academy",
    locale: "zh_TW",
    type: "article",
  },
};

export default function MediaWorldTaiwanTwPage() {
  return (
    <SiteFrame locale="zh-tw">
      <MediaWorldTaiwanTw />
    </SiteFrame>
  );
}
