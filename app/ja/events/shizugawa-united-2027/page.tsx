import type { Metadata } from "next";
import { getShizugawaHostedCheckout } from "@/lib/miyagi-united-payments";

export const dynamic = "force-dynamic";
import { SiteFrame } from "@/components/site-frame";
import { MiyagiUnitedProgramme } from "@/components/united-miyagi";

export const metadata: Metadata = {
  title: "RBA UNITED｜志津川育成合宿からRIZEHOPEへ",
  description: "2月6〜7日の志津川育成合宿は施設申請を見送り、新規受付停止。既存のお申し込みのご案内とRIZEHOPE JAPAN 2027の参加条件。",
  alternates: { canonical: "/ja/events/shizugawa-united-2027" },
};

export default function Page() {
  return <SiteFrame locale="ja"><MiyagiUnitedProgramme shizugawaPayable={getShizugawaHostedCheckout().open}/></SiteFrame>;
}
