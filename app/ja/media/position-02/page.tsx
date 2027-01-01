import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPosition02Article, MEDIA_BRAND } from "@/components/ikusei-media";

// Data article series 「現在地」 #2 — the university level.
// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/UNIVERSITY_01.md
// Simplified Chinese edition: /zh-cn/media/position-02.
export const metadata: Metadata = {
  title: { absolute: `現在地②——大学バスケは「通過点」になったのか｜${MEDIA_BRAND}` },
  description:
    "登録651チームと、JBA登録「大学」区分12,315人。特別指定選手とB.LEAGUEドラフトで、大学は通過点に動き始めた。けれど、その変化の「量」は公表データでは測れない。制度と数字で確かめる。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/position-02" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "現在地②——大学バスケは「通過点」になったのか",
    description: "651チームと1万2千人。制度は通過点に動き始めた。数字は、まだ追いついていない。",
    url: "https://riotbasketballacademy.com/ja/media/position-02",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaPosition02Page() {
  return (
    <SiteFrame locale="ja">
      <MediaPosition02Article />
    </SiteFrame>
  );
}
