import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaGuideCosts, MEDIA_BRAND } from "@/components/ikusei-media";

// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_02_COSTS.md
export const metadata: Metadata = {
  title: { absolute: `費用——バスケにかかるお金の全体像｜${MEDIA_BRAND}` },
  description:
    "部活・地域クラブ・Bユースでまったく違う、バスケにかかるお金の構造。相場の断定ではなく、入る前に確認したい5項目の地図として書く。2026年からの地域移行で構造がどう変わるかも含めて。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/guide-costs" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <MediaGuideCosts />
    </SiteFrame>
  );
}
