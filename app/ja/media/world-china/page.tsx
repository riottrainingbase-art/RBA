import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MEDIA_BRAND } from "@/components/ikusei-media";
import { MediaWorldChina } from "@/components/ikusei-media-world";

// World desk profile #4 — China, Japanese edition.
// Asia Cup results: FIBA official news. The Feb 2027 Shenzhen exchange
// is stated without opponent teams or venues. Registration totals
// unverified by this desk and stated as such.
export const metadata: Metadata = {
  title: { absolute: `世界の育成事情④ 中国——体育学校とアカデミーが並走する、巨大な育成圏｜${MEDIA_BRAND}` },
  description:
    "アジアの決勝の常連。体育学校、クラブ、アカデミーが並走する構造と、2027年2月の深圳チームの来日交流、中国語白皮書という既存の橋を記録する。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/world-china" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界の育成事情④ 中国——体育学校とアカデミーが並走する、巨大な育成圏",
    description: "日本の路は1本の太さ、中国は路の多さ。構造の違いから、日本の地域移行に「並走」という選択肢を置く。",
    url: "https://riotbasketballacademy.com/ja/media/world-china",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaWorldChinaPage() {
  return (
    <SiteFrame locale="ja">
      <MediaWorldChina />
    </SiteFrame>
  );
}
