import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaReportArticle, MEDIA_BRAND } from "@/components/ikusei-media";

// Flagship report (mini edition). Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/REPORT_2027.md
// NOTE: this route already exists on preview-rba / production (media launch
// 2027-01-01); it is included in this staging tree so the release package is
// complete and build-verifiable in one place. Content is identical.
export const metadata: Metadata = {
  title: { absolute: `日本ユースバスケットボール育成レポート 2027（ミニ版）｜${MEDIA_BRAND}` },
  description:
    "U18登録選手の99.5%は学校の部活にいて、Bユース・クラブ側は655人。日本の育成の全体図を、データと制度から描く創刊特集。数値の出典はすべて明記。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/report-2027" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "日本ユースバスケットボール育成レポート 2027（ミニ版）",
    description: "58万人の土台と、655人の細さ。日本の育成の全体図。",
    url: "https://riotbasketballacademy.com/ja/media/report-2027",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaReportPage() {
  return (
    <SiteFrame locale="ja">
      <MediaReportArticle />
    </SiteFrame>
  );
}
