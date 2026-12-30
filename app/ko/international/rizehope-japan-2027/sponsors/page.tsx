import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeSponsors, rizehopeRegistrationOpen } from "@/components/rizehope-sponsors";

export const metadata: Metadata = {
  title: "후원 안내｜RIZEHOPE JAPAN 2027 | RBA",
  description: "2027년 2월 27일・28일, 미야기현 시바타초. U12 국제 교류 대회 RIZEHOPE JAPAN 2027의 후원 안내. 후원금 사용처(운영비 ¥466,200 내역), 타이틀 파트너 ¥500,000(안)・Main Partner ¥300,000・Official Partner ¥150,000・Community Partner ¥100,000, 특전(홈페이지 배너・회장 노보리・대회 T셔츠・프로그램・SNS・MC 소개・실시 보고). 신청・상담 마감 목표 2027년 1월 12일.",
  alternates: { canonical: "https://riotbasketballacademy.com/ko/international/rizehope-japan-2027/sponsors" },
};
export const dynamic = "force-dynamic";

export default function Page() {
  const open = rizehopeRegistrationOpen();
  return (
    <SiteFrame locale="ko">
      <RizehopeSponsors locale="ko" open={open} />
    </SiteFrame>
  );
}
