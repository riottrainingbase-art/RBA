import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaPositionArticleKo, MEDIA_BRAND_KO } from "@/components/ikusei-media-ko";

// Data article series 「현재 위치」 #1, Korean edition. Full translation of
// the Japanese original (app/ja/media/position-01).
export const metadata: Metadata = {
  title: { absolute: `현재 위치 ①——일본의 육성을 세계의 잣대로 재다｜${MEDIA_BRAND_KO}` },
  description:
    "등록 선수 약 58만 명의 토대와, B유스·클럽 측 655명의 가늘함. 평균 신장 192cm로 세계 무대에 선 2023년 일본 대표팀. 일본 육성의 현재 위치를 치켜세우기가 아니라 숫자로 보여줍니다.",
  alternates: { canonical: "https://riotbasketballacademy.com/ko/media/position-01" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "현재 위치 ①——일본의 육성을 세계의 잣대로 재다",
    description: "약 58만 명의 토대와, 655명의 가늘함. 일본의 육성은 세계 어디에 있는가.",
    url: "https://riotbasketballacademy.com/ko/media/position-01",
    siteName: "Riot Basketball Academy",
    locale: "ko_KR",
    type: "article",
  },
};

export default function MediaPositionKoPage() {
  return (
    <SiteFrame locale="ko">
      <MediaPositionArticleKo />
    </SiteFrame>
  );
}
