import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeSponsors, rizehopeRegistrationOpen } from "@/components/rizehope-sponsors";

export const metadata: Metadata = {
  title: "協賛のご案内｜RIZEHOPE JAPAN 2027 | RBA",
  description: "2027年2月27日・28日、宮城県柴田町。U12国際交流大会RIZEHOPE JAPAN 2027の協賛案内。協賛金の使い道（運営費¥466,200の内訳）、冠名パートナー¥500,000（案）・Main Partner ¥300,000・Official Partner ¥150,000・Community Partner ¥100,000、特典（ホームページバナー・会場のぼり・大会Tシャツ・プログラム・SNS・MC紹介・実施報告）。申込・相談の締切目安は2027年1月12日。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027/sponsors" },
};
export const dynamic = "force-dynamic";

export default function RizehopeSponsorsJa() {
  const open = rizehopeRegistrationOpen();
  return (
    <SiteFrame locale="ja">
      <RizehopeSponsors locale="ja" open={open} />
    </SiteFrame>
  );
}
