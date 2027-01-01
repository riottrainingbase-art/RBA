import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { CompetitionsHome } from "@/components/ikusei-competitions";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// Competitions desk index — 育つ現場「大会カバレッジ」.
// Design: ~/workspace/proactivity/basunavi-coverage-2027-01-01/COVERAGE_DESIGN.md
// Data source of truth: tournaments.csv in the same folder (via competitions-data.ts).
export const metadata: Metadata = {
  title: { absolute: `大会インデックス——日本の育成の公式ルート地図｜${MEDIA_BRAND}` },
  description:
    "バスケットボールLIVEが配信する大会を背骨に、U12→U15→U18→プロ・代表という日本の育成の公式ルートを1枚の地図に。速報ではなく、地図化と接続の記録。配信範囲は2027年1月1日時点の公式公開情報に基づき、未確認事項は未確認と明記する。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/competitions" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "大会インデックス——日本の育成の公式ルート地図",
    description: "U12→U15→U18→プロ・代表。大会と大会のあいだの「接続」を描くインデックス。",
    url: "https://riotbasketballacademy.com/ja/media/competitions",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "website",
  },
};

export default function CompetitionsHomePage() {
  return (
    <SiteFrame locale="ja">
      <CompetitionsHome />
    </SiteFrame>
  );
}
