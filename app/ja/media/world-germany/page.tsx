import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldGermany, MEDIA_BRAND } from "@/components/ikusei-media";

// World desk profile #2 — Germany, Japanese edition.
// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_02_GERMANY.md
// Simplified Chinese edition: /zh-cn/media/world-germany.
export const metadata: Metadata = {
  title: { absolute: `世界の育成事情② ドイツ——学校ではなく、クラブが育てる国｜${MEDIA_BRAND}` },
  description:
    "DBB会員288,444人、クラブ2,123。学校ではなく地域クラブが育て、指導の質はライセンス制度が担保する。日本と割り振りが逆の国を、同じ項目で測る。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/world-germany" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界の育成事情② ドイツ——学校ではなく、クラブが育てる国",
    description: "クラブが育てる国は、入口の広さと指導の質をどう担保しているのか。",
    url: "https://riotbasketballacademy.com/ja/media/world-germany",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaWorldGermanyPage() {
  return (
    <SiteFrame locale="ja">
      <MediaWorldGermany />
    </SiteFrame>
  );
}
