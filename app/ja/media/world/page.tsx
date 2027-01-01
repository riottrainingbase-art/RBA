import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MEDIA_BRAND } from "@/components/ikusei-media";
import { MediaWorldHub } from "@/components/ikusei-media-world";

// World / Asia desk hub, Japanese edition.
// Rankings band: FIBA official ranking pages, checked 2027-01-01.
export const metadata: Metadata = {
  title: { absolute: `世界・アジアデスク｜${MEDIA_BRAND}` },
  description:
    "日本の育成を、世界の側から測る。FIBAランキングとアジアの順位表、国別プロフィール「世界の育成事情」と、RBAのアジアの現場の記録を集めるデスク。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/world" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界・アジアデスク",
    description: "持ち上げではなく位置づけ。ランキング、アジアの順位表、国ごとの構造で日本の現在地を示す。",
    url: "https://riotbasketballacademy.com/ja/media/world",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "website",
  },
};

export default function MediaWorldHubPage() {
  return (
    <SiteFrame locale="ja">
      <MediaWorldHub />
    </SiteFrame>
  );
}
