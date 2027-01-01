import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldTaiwan, MEDIA_BRAND } from "@/components/ikusei-media";

// World desk profile #1 — Taiwan, Japanese edition.
// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_01_TAIWAN.md
// Chinese editions: /zh-cn/media/world-taiwan (simplified),
// /zh-tw/media/world-taiwan (traditional, rewritten for Taiwan readers).
export const metadata: Metadata = {
  title: { absolute: `世界の育成事情① 台湾——学校リーグがアリーナを埋める国｜${MEDIA_BRAND}` },
  description:
    "日本と構造が最も近い国。體育班が専任コーチの配置と訓練上限を法規に書き、学校リーグのコーチに連盟ライセンスを求める。同じ項目で、台湾の育成を測る。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/world-taiwan" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界の育成事情① 台湾——学校リーグがアリーナを埋める国",
    description: "體育班、コーチのライセンス、進学への直結——学校の中で専門化する完成形。",
    url: "https://riotbasketballacademy.com/ja/media/world-taiwan",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaWorldTaiwanPage() {
  return (
    <SiteFrame locale="ja">
      <MediaWorldTaiwan />
    </SiteFrame>
  );
}
