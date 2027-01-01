import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaNbaArticle, MEDIA_BRAND } from "@/components/ikusei-media";

// NBA pillar, domestic version #1. Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/NBA_QUESTION_01.md
export const metadata: Metadata = {
  title: { absolute: `日本からNBA選手は生まれるのか——土壌と現在地のあいだ｜${MEDIA_BRAND}` },
  description:
    "登録選手58万人の土壌から、八村塁と河村勇輝は出た。では、なぜもっと出ないのか。655人の細さと接続の数字で、落差の正体を示す。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/nba-question" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "日本からNBA選手は生まれるのか——土壌と現在地のあいだ",
    description: "土壌の数字と、到達点の数字を並べて答える。",
    url: "https://riotbasketballacademy.com/ja/media/nba-question",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaNbaPage() {
  return (
    <SiteFrame locale="ja">
      <MediaNbaArticle />
    </SiteFrame>
  );
}
