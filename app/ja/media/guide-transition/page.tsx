import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaGuideTransition, MEDIA_BRAND } from "@/components/ikusei-media";

// Parent guide ③ transition. Full text source of truth:
// ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_03_TRANSITION.md
// Route already exists on preview-rba / production; included in this staging
// tree so the release package is complete in one place.
export const metadata: Metadata = {
  title: { absolute: `地域移行——2026年から、部活はどう変わるのか｜${MEDIA_BRAND}` },
  description:
    "小中学生の保護者へ。「部活がなくなる」という不安に、決まっていることと、まだ決まっていないことを分けて、時系列で答えます。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/guide-transition" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "地域移行——2026年から、部活はどう変わるのか",
    description: "決まっていることと、まだ決まっていないことを分けて答える。保護者への解説③。",
    url: "https://riotbasketballacademy.com/ja/media/guide-transition",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaGuideTransitionPage() {
  return (
    <SiteFrame locale="ja">
      <MediaGuideTransition />
    </SiteFrame>
  );
}
