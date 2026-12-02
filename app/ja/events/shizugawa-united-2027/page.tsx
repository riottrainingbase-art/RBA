import type { Metadata } from "next";
import { getShizugawaHostedCheckout } from "@/lib/miyagi-united-payments";

export const dynamic = "force-dynamic";
import { SiteFrame } from "@/components/site-frame";
import { MiyagiUnitedProgramme } from "@/components/united-miyagi";

export const metadata: Metadata = {
  title: "RBA UNITED｜志津川育成合宿からRIZEHOPEへ",
  description: "2027年2月6〜7日 東北育成合宿。小4〜中3。会場・受入条件と正式受付状況を確認。RIZEHOPEは審査後に前金案内。",
  alternates: { canonical: "/ja/events/shizugawa-united-2027" },
};

export default function Page() {
  return <SiteFrame locale="ja"><MiyagiUnitedProgramme shizugawaPayable={getShizugawaHostedCheckout().open}/></SiteFrame>;
}
