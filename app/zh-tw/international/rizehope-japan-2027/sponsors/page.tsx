import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeSponsors, rizehopeRegistrationOpen } from "@/components/rizehope-sponsors";

export const metadata: Metadata = {
  title: "贊助指南｜RIZEHOPE JAPAN 2027 | RBA",
  description: "2027年2月27日・28日，宮城縣柴田町。U12國際交流大會RIZEHOPE JAPAN 2027贊助指南：贊助金用途（營運費¥466,200明細）、冠名合作夥伴¥500,000（提案）・Main Partner ¥300,000・Official Partner ¥150,000・Community Partner ¥100,000、權益（官方網站橫幅・會場直旗・大會T恤・手冊・社群・MC介紹・成果報告）。申請・洽詢截止目標2027年1月12日。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-tw/international/rizehope-japan-2027/sponsors" },
};
export const dynamic = "force-dynamic";

export default function Page() {
  const open = rizehopeRegistrationOpen();
  return (
    <SiteFrame locale="zh-tw">
      <RizehopeSponsors locale="zh-tw" open={open} />
    </SiteFrame>
  );
}
