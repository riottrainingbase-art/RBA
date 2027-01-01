import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaHomeKo, MEDIA_BRAND_KO, MEDIA_TAGLINE_KO } from "@/components/ikusei-media-ko";

// Korean edition of the media 「성장 현장」 (SODATSU GENBA). The /ko locale
// had no media section before this page — this hub and the routes under
// /ko/media/ are new, built on the /ja/media pattern. Articles not yet in
// Korean are linked to the Japanese edition and labelled as such.
export const metadata: Metadata = {
  title: { absolute: `${MEDIA_BRAND_KO}｜유소년 농구를 기록하는 미디어` },
  description: `일본 농구의 '육성'을 전문으로 취재하는 미디어. ${MEDIA_TAGLINE_KO} 학교 부활동·지역 클럽·B유스·아카데미——아이가 자라는 현장을 가로질러, 진로를 고민하는 학부모와 지도자를 위해 기록합니다. 운영은 Riot Basketball Academy(고지 완료).`,
  alternates: { canonical: "https://riotbasketballacademy.com/ko/media" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${MEDIA_BRAND_KO}｜육성을 전문으로 기록하는 미디어`,
    description: `${MEDIA_TAGLINE_KO} 일본 농구의 육성을 전문으로 취재하는 미디어.`,
    url: "https://riotbasketballacademy.com/ko/media",
    siteName: "Riot Basketball Academy",
    locale: "ko_KR",
    type: "website",
  },
};

export default function MediaHomeKoPage() {
  return (
    <SiteFrame locale="ko">
      <MediaHomeKo />
    </SiteFrame>
  );
}
