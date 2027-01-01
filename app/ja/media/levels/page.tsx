import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { LevelsHome } from "@/components/ikusei-levels";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// Levels desk index — 育つ現場「年代別レベル」.
// Governing doc: ~/workspace/proactivity/rba-media-domestic-2027-01-01/LEVEL_MAP.md
// Numbers' sources of truth: the pack's desks (prefecture survey,
// DATA_POSITION_01, WORLD_BENCHMARKS.md, UNIVERSITY_DESK.md).
export const metadata: Metadata = {
  title: { absolute: `年代別レベル——梯子の全体図｜${MEDIA_BRAND}` },
  description:
    "U12（ミニ）、U15（中学・クラブ）、U18（高校・Bユース）、大学、出口（B.LEAGUE・代表・海外）。日本の育成の全レベルに、日本の構造と数字と、世界の物差し（FIBAの結果とランキング）を並べた索引。測れない段では、測れないと書く。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/levels" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "年代別レベル——梯子の全体図",
    description: "U12から、出口まで。各レベルに日本の数字と世界の相対位置を並べる。",
    url: "https://riotbasketballacademy.com/ja/media/levels",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "website",
  },
};

export default function LevelsHomePage() {
  return (
    <SiteFrame locale="ja">
      <LevelsHome />
    </SiteFrame>
  );
}
