import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaGuideCosts, MEDIA_BRAND } from "@/components/ikusei-media";

// Parent guide ② costs. Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_02_COSTS.md
// Route already exists on preview-rba / production; included in this staging
// tree so the release package is complete in one place.
export const metadata: Metadata = {
  title: { absolute: `費用——バスケにかかるお金の全体像｜${MEDIA_BRAND}` },
  description:
    "育成年代の保護者へ。相場の断定はしません。月謝の安さだけでは見えない全体像と、入る前に確認したい5項目を、地図として書きます。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/guide-costs" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "費用——バスケにかかるお金の全体像",
    description: "月謝だけでは見えない全体像と、確認したい5項目。保護者への解説②。",
    url: "https://riotbasketballacademy.com/ja/media/guide-costs",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaGuideCostsPage() {
  return (
    <SiteFrame locale="ja">
      <MediaGuideCosts />
    </SiteFrame>
  );
}
