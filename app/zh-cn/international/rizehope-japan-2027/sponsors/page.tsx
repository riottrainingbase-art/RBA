import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeSponsors, rizehopeRegistrationOpen } from "@/components/rizehope-sponsors";

export const metadata: Metadata = {
  title: "赞助指南｜RIZEHOPE JAPAN 2027 | RBA",
  description: "2027年2月27日・28日，宫城县柴田町。U12国际交流大会RIZEHOPE JAPAN 2027赞助指南：赞助金用途（运营费¥466,200明细）、冠名合作伙伴¥500,000（提案）・Main Partner ¥300,000・Official Partner ¥150,000・Community Partner ¥100,000、权益（官方网站横幅・会场直旗・大会T恤・手册・社交媒体・MC介绍・成果报告）。申请・咨询截止目标2027年1月12日。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/international/rizehope-japan-2027/sponsors" },
};
export const dynamic = "force-dynamic";

export default function Page() {
  const open = rizehopeRegistrationOpen();
  return (
    <SiteFrame locale="zh-cn">
      <RizehopeSponsors locale="zh-cn" open={open} />
    </SiteFrame>
  );
}
