import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPosition03Article } from "@/components/ikusei-media-survey";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// Data article series 「現在地」 #3 — U12 registration transparency.
// Source material: 47-prefecture survey 2027-01-01
// (~/workspace/proactivity/prefecture-minibasu-survey-2027-01-01/).
export const metadata: Metadata = {
  title: { absolute: `現在地③——U12の土台は、数えられていない｜${MEDIA_BRAND}` },
  description:
    "47都道府県協会の公式サイトを全部調べた。U12の登録チーム数・選手数を公表しているのは5県だけ。地域移行への公式言及は0県。公表された数字と、数字のない現実を並べる。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/position-03" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "現在地③——U12の土台は、数えられていない",
    description: "登録数を公表しているのは47県のうち5県だけ。子どもは今日も体育館にいる。ただ、数えられていないだけだ。",
    url: "https://riotbasketballacademy.com/ja/media/position-03",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaPosition03Page() {
  return (
    <SiteFrame locale="ja">
      <MediaPosition03Article />
    </SiteFrame>
  );
}
