import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldHubKo, MEDIA_BRAND_KO } from "@/components/ikusei-media-ko";

// World / Asia desk hub, Korean edition. FIBA rankings verified against
// FIBA's official publication as of 2027-01-01 (youth boys Japan 29th /
// 439.5 pts, youth girls 6th / 658.2 pts, senior men 22nd, senior women
// 9th). The world-position / world-taiwan / world-germany articles exist
// only in Japanese for now and are linked and labelled as such.
export const metadata: Metadata = {
  title: { absolute: `세계·아시아 데스크｜${MEDIA_BRAND_KO}` },
  description:
    "일본의 육성을 세계의 잣대로 재는 창구. FIBA 유스 세계 랭킹 남자 29위·여자 6위와, 대만·말레이시아·한국·중국의 육성 현장을 전합니다.",
  alternates: { canonical: "https://riotbasketballacademy.com/ko/media/world" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `세계·아시아 데스크｜${MEDIA_BRAND_KO}`,
    description: "FIBA 랭킹과 아시아 각지의 현장으로, 일본 육성의 현재 위치를 잽니다.",
    url: "https://riotbasketballacademy.com/ko/media/world",
    siteName: "Riot Basketball Academy",
    locale: "ko_KR",
    type: "website",
  },
};

export default function MediaWorldKoPage() {
  return (
    <SiteFrame locale="ko">
      <MediaWorldHubKo />
    </SiteFrame>
  );
}
