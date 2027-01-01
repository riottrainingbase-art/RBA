import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPrefecture02Article } from "@/components/ikusei-media-survey";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// Prefecture series 「県別ミニバス事情」 #2 — Niigata.
export const metadata: Metadata = {
  title: { absolute: `新潟県——「1年で90チーム減った」という数字｜県別ミニバス事情②｜${MEDIA_BRAND}` },
  description:
    "新潟県のU12登録は256チームから166チームへ（協会事業報告書）。ただし両方とも4月上旬時点の数字。留保を付けたまま、この数字の読み方を考える。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/prefecture-02" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "新潟県——「1年で90チーム減った」という数字",
    description: "減ったのがチームなのか、数え方なのか。そこを確かめるのが先で、騒ぐのはその後だ。",
    url: "https://riotbasketballacademy.com/ja/media/prefecture-02",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaPrefecture02Page() {
  return (
    <SiteFrame locale="ja">
      <MediaPrefecture02Article />
    </SiteFrame>
  );
}
