import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaGuidePathways, MEDIA_BRAND } from "@/components/ikusei-media";

// Parent guide ① pathways. Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_01_PATHWAYS.md
// Route already exists on preview-rba / production; included in this staging
// tree so the release package is complete in one place.
export const metadata: Metadata = {
  title: { absolute: `進路——部活・クラブ・Bユース、3つの道は何が違うのか｜${MEDIA_BRAND}` },
  description:
    "小学校高学年〜中学生の保護者へ。部活・クラブ・Bユース。違いを見る物差しは費用や練習回数ではなく「誰が、どう教えているか」。まず数字から、3つの道の違いを整理します。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/guide-pathways" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "進路——部活・クラブ・Bユース、3つの道は何が違うのか",
    description: "3つの道の違いを、数字から整理する保護者への解説①。",
    url: "https://riotbasketballacademy.com/ja/media/guide-pathways",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaGuidePathwaysPage() {
  return (
    <SiteFrame locale="ja">
      <MediaGuidePathways />
    </SiteFrame>
  );
}
