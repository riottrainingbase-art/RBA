import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaRtbNewyearReport, MEDIA_BRAND } from "@/components/ikusei-media";

// Scene report — photo-led record of the RTB New Year S&C clinic
// (2027-01-02/03, RBA's own base in Sendai). Photo and facts verified
// against the on-site record of 2027-01-02 (U12 morning session).
// DRAFT on branch content/rtb-newyear-sc-20270102 — not yet released.
export const metadata: Metadata = {
  title: { absolute: `年始は、体から始める——RTB新春S&C、U12の午前の記録｜${MEDIA_BRAND}` },
  description:
    "2027年1月2日、仙台・RTB。U12の選手が集まった新春S&Cクリニックの午前を、当日の写真で記録する現場レポート。バーの下で自分の体重と向き合う、年始の体づくり。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/rtb-newyear-sc-2027" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "年始は、体から始める——RTB新春S&C、U12の午前の記録",
    description: "正月2日のRTB。ボールではなく体づくりから始まる新年。インバーテッドロウと、互いのフォームを見る選手たち。当日の写真で残す現場レポート。",
    url: "https://riotbasketballacademy.com/ja/media/rtb-newyear-sc-2027",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
    images: [{ url: "https://riotbasketballacademy.com/media/rtb-2027/newyear-sc-1.jpg" }],
  },
};

export default function MediaRtbNewyearReportPage() {
  return (
    <SiteFrame locale="ja">
      <MediaRtbNewyearReport />
    </SiteFrame>
  );
}
