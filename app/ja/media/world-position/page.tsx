import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MEDIA_BRAND } from "@/components/ikusei-media";
import { MediaWorldPosition } from "@/components/ikusei-media-world";

// World desk position paper — Japan in the FIBA rankings and Asia Cup
// tables. Numbers: FIBA official pages, checked 2027-01-01.
export const metadata: Metadata = {
  title: { absolute: `世界の中の日本の現在地——ランキングと、アジアの順位表で読む｜${MEDIA_BRAND}` },
  description:
    "ユースは男子29位・女子6位、シニアは男子22位・女子9位。アジアカップの順位表を並べると、男子は4強の線のすぐ下、女子は表彰台が日常。男女で違う現在地を数字で読む。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/world-position" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界の中の日本の現在地——ランキングと、アジアの順位表で読む",
    description: "男子は「あと1枠」の場所にいて、女子はアジアの表彰台が日常。FIBA公式の数字で現在地を固定する。",
    url: "https://riotbasketballacademy.com/ja/media/world-position",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaWorldPositionPage() {
  return (
    <SiteFrame locale="ja">
      <MediaWorldPosition />
    </SiteFrame>
  );
}
