import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaSagaReport, MEDIA_BRAND } from "@/components/ikusei-media";

// Scene report #1 — photo-led record of the Saga WINTER CLINIC
// (2026-12-28/29, RBA-hosted, 361° Japan award support). Facts and photos
// verified against the on-site records in
// ~/workspace/proactivity/saga-day2-pack-2026-12-28/.
export const metadata: Metadata = {
  title: { absolute: `佐賀WINTER CLINIC——2日間、5つの部の記録｜${MEDIA_BRAND}` },
  description:
    "2026年12月28・29日、佐賀。県をまたいで集まった48人の選手と、5つの部、361° Japanの表彰。RBAが主催したクリニックの現場を、当日の集合写真で記録する現場レポート。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/saga-winter-clinic-2026" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "佐賀WINTER CLINIC——2日間、5つの部の記録",
    description: "年末の佐賀、2日間5つの部。県をまたいで集まった選手たちと、361°の表彰。当日の集合写真で残す現場レポート。",
    url: "https://riotbasketballacademy.com/ja/media/saga-winter-clinic-2026",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
    images: [{ url: "https://riotbasketballacademy.com/media/saga-2026/group-2.jpg" }],
  },
};

export default function MediaSagaReportPage() {
  return (
    <SiteFrame locale="ja">
      <MediaSagaReport />
    </SiteFrame>
  );
}
