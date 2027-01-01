import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MEDIA_BRAND } from "@/components/ikusei-media";
import { MediaWorldMalaysia } from "@/components/ikusei-media-world";

// World desk field note — Malaysia. RBA's own activity record,
// disclosed as such. Federation registration totals unverified.
export const metadata: Metadata = {
  title: { absolute: `現場編 マレーシア——ペナンの体育館で続く、指導の往復｜${MEDIA_BRAND}` },
  description:
    "ペナンとクアラルンプールで何度も開いたクリニック、2026年12月の州代表女子との合同キャンプ、U15女子への継続支援。RBA当事者の記録として書く現場編。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/world-malaysia" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "マレーシア——ペナンの体育館で続く、指導の往復",
    description: "統計ではなく現場の記録。行って教え、読まれて学ぶ往復の回数が、この現場の実績です。",
    url: "https://riotbasketballacademy.com/ja/media/world-malaysia",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaWorldMalaysiaPage() {
  return (
    <SiteFrame locale="ja">
      <MediaWorldMalaysia />
    </SiteFrame>
  );
}
