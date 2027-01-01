import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPrefecture01Article } from "@/components/ikusei-media-survey";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// Prefecture series 「県別ミニバス事情」 #1 — Shizuoka.
export const metadata: Metadata = {
  title: { absolute: `静岡県——登録数を、毎年出す県｜県別ミニバス事情①｜${MEDIA_BRAND}` },
  description:
    "静岡県のU12登録は213チーム・4,390人（2025年度）。前年度の数字まで総会資料に出す県は、47県の中で際立っている。数字を出す県は、減ったときも隠さない。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/prefecture-01" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "静岡県——登録数を、毎年出す県",
    description: "213チーム・4,390人。減った年の数字も同じ表に出てくる。それが静岡の数字を「使える数字」にしている。",
    url: "https://riotbasketballacademy.com/ja/media/prefecture-01",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaPrefecture01Page() {
  return (
    <SiteFrame locale="ja">
      <MediaPrefecture01Article />
    </SiteFrame>
  );
}
