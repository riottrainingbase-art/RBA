import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPositionArticle, MEDIA_BRAND } from "@/components/ikusei-media";

// Data article series 「現在地」 #1. Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/DATA_POSITION_01.md
export const metadata: Metadata = {
  title: { absolute: `現在地①——日本の育成を、世界の物差しで測る｜${MEDIA_BRAND}` },
  description:
    "登録選手58万人の土台と、Bユース・クラブ側655人の細さ。平均身長192cmで世界の舞台に立った2023年の日本代表。日本の育成の現在地を、持ち上げではなく数字で示す。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/position-01" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "現在地①——日本の育成を、世界の物差しで測る",
    description: "58万人の土台と、655人の細さ。日本の育成は世界のどこにいるのか。",
    url: "https://riotbasketballacademy.com/ja/media/position-01",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaPositionPage() {
  return (
    <SiteFrame locale="ja">
      <MediaPositionArticle />
    </SiteFrame>
  );
}
