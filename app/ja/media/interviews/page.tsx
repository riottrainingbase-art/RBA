import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaInterviews, MEDIA_BRAND } from "@/components/ikusei-media";

// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/INTERVIEWS.md
export const metadata: Metadata = {
  title: { absolute: `指導者インタビュー——立場の違う4人に聞く｜${MEDIA_BRAND}` },
  description:
    "中学校の部活顧問、Bユースのコーチ、地域クラブの代表、高校の指導者。RBAの外の指導者に「判断と制約」を聞く連載の案内と、選定基準の公開。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/interviews" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <MediaInterviews />
    </SiteFrame>
  );
}
