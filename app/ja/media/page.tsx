import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaHome, MEDIA_BRAND, MEDIA_TAGLINE } from "@/components/ikusei-media";

// Brand name 「育つ現場」 formally decided 2027-01-01. The former provisional
// name 「育成の現場」 is kept in the title/description below as an SEO anchor.
export const metadata: Metadata = {
  title: { absolute: `${MEDIA_BRAND}｜バスケットボールの育成の現場を追うメディア` },
  description: `日本のバスケットボールの「育成」を専門に取材するメディア。${MEDIA_TAGLINE}学校部活・地域クラブ・Bユース・アカデミー——子どもが育つ、育成の現場を横断し、進路を考える保護者と指導者のために記録する。運営はRiot Basketball Academy（開示済み）。`,
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${MEDIA_BRAND}｜育成を専門に追うメディア`,
    description: `${MEDIA_TAGLINE}日本のバスケットボールの育成を専門に取材するメディア。`,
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
