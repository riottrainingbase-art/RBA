import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaHome, MEDIA_BRAND, MEDIA_TAGLINE } from "@/components/ikusei-media";

// PROVISIONAL: brand name 「育成の現場」 is a candidate; final name is the user's decision.
export const metadata: Metadata = {
  title: { absolute: `${MEDIA_BRAND}｜バスケットボールの育成を専門に追うメディア` },
  description: `日本のバスケットボールの「育成」を専門に取材するメディア。${MEDIA_TAGLINE}学校部活・地域クラブ・Bユース・アカデミーを横断し、進路を考える保護者と指導者のために記録する。運営はRiot Basketball Academy（開示済み）。`,
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${MEDIA_BRAND}｜育成を専門に追うメディア`,
    description: MEDIA_TAGLINE,
    url: "https://riotbasketballacademy.com/ja/media",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "website",
  },
};

export default function MediaHomePage() {
  return (
    <SiteFrame locale="ja">
      <MediaHome />
    </SiteFrame>
  );
}
