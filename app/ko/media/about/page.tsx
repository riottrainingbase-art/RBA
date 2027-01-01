import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaAboutKo, MEDIA_BRAND_KO } from "@/components/ikusei-media-ko";

// Korean edition of the about / editorial-policy page. Full translation of
// the Japanese original — every rule's substance is identical.
export const metadata: Metadata = {
  title: { absolute: `이 미디어에 대하여·편집 방침｜${MEDIA_BRAND_KO}` },
  description:
    "운영자 고지, 주최 사업의 취급, 광고와 기사의 구분, 정정 방법, 미성년자 사진·영상의 규칙. 육성 전문 미디어 '성장 현장'의 편집 방침을 전문 공개합니다.",
  alternates: { canonical: "https://riotbasketballacademy.com/ko/media/about" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `이 미디어에 대하여·편집 방침｜${MEDIA_BRAND_KO}`,
    description: "운영자 고지와 취재·게재의 규칙을 먼저 공개합니다.",
    url: "https://riotbasketballacademy.com/ko/media/about",
    siteName: "Riot Basketball Academy",
    locale: "ko_KR",
    type: "website",
  },
};

export default function MediaAboutKoPage() {
  return (
    <SiteFrame locale="ko">
      <MediaAboutKo />
    </SiteFrame>
  );
}
