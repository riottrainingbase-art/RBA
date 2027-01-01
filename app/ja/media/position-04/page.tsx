import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPosition04Article } from "@/components/ikusei-media-survey";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// Data article series 「現在地」 #4 — U12 leagues and the streaming gap.
// Source material: 47-prefecture survey 2027-01-01.
export const metadata: Metadata = {
  title: { absolute: `現在地④——試合は増えた。県予選は、映らない｜${MEDIA_BRAND}` },
  description:
    "U12リーグは約30県に広がった。本大会は全144試合が配信されるのに、都道府県予選の配信告知は47県でゼロ。映しているのは地元テレビと協会自身だった。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/position-04" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "現在地④——試合は増えた。県予選は、映らない",
    description: "リーグ化は約30県。本大会は全試合配信、県予選はゼロ。県予選は、その県の育成の現在地がいちばん濃く出る場所だ。",
    url: "https://riotbasketballacademy.com/ja/media/position-04",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaPosition04Page() {
  return (
    <SiteFrame locale="ja">
      <MediaPosition04Article />
    </SiteFrame>
  );
}
