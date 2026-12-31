import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaReportArticle, MEDIA_BRAND } from "@/components/ikusei-media";

// Flagship article #1. Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/REPORT_2027.md
export const metadata: Metadata = {
  title: { absolute: `日本ユースバスケットボール育成レポート 2027（ミニ版）｜${MEDIA_BRAND}` },
  description:
    "U18登録選手135,458人のうち99.5%は学校の部活、Bユースの路は655人。2015年のマンツーマンの決定、部活の日常、2026–2031の地域移行まで、日本の育成の全体図をデータと制度から描く。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/report-2027" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "日本ユースバスケットボール育成レポート 2027（ミニ版）",
    description: "日本の育成は「はしご」ではなく「2本の並行路」。全体図をデータで描く。",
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
