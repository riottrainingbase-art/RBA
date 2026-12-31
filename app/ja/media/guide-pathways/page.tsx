import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaGuidePathways, MEDIA_BRAND } from "@/components/ikusei-media";

// Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_01_PATHWAYS.md
export const metadata: Metadata = {
  title: { absolute: `進路——部活・クラブ・Bユース、3つの道は何が違うのか｜${MEDIA_BRAND}` },
  description:
    "中学校でバスケを続ける道は、部活・地域クラブ・Bユースの3つ。費用や練習の回数ではなく「誰が、どう教えているか」の視点で、それぞれの違いと、親ができるいちばん大事なことを整理する。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/guide-pathways" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <MediaGuidePathways />
    </SiteFrame>
  );
}
