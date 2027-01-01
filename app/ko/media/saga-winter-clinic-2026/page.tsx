import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaSagaReportKo, MEDIA_BRAND_KO } from "@/components/ikusei-media-ko";

// Scene report #1, Korean edition — photo-led record of the Saga WINTER
// CLINIC (2026-12-28/29, RBA-hosted, 361° Japan award support). Same facts
// and photos as the Japanese original.
export const metadata: Metadata = {
  title: { absolute: `사가 WINTER CLINIC——이틀, 다섯 개 부의 기록｜${MEDIA_BRAND_KO}` },
  description:
    "2026년 12월 28·29일, 사가. 현을 넘어 모인 48명의 선수와 다섯 개 부, 361° Japan의 시상. RBA가 주최한 클리닉의 현장을 당일 단체 사진으로 기록하는 현장 리포트.",
  alternates: { canonical: "https://riotbasketballacademy.com/ko/media/saga-winter-clinic-2026" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "사가 WINTER CLINIC——이틀, 다섯 개 부의 기록",
    description: "연말의 사가, 이틀에 다섯 개 부. 현을 넘어 모인 선수들과 361°의 시상을 당일 단체 사진으로 남기는 현장 리포트.",
    url: "https://riotbasketballacademy.com/ko/media/saga-winter-clinic-2026",
    siteName: "Riot Basketball Academy",
    locale: "ko_KR",
    type: "article",
    images: [{ url: "https://riotbasketballacademy.com/media/saga-2026/group-2.jpg" }],
  },
};

export default function MediaSagaReportKoPage() {
  return (
    <SiteFrame locale="ko">
      <MediaSagaReportKo />
    </SiteFrame>
  );
}
