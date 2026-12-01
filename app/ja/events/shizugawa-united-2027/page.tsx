import type { Metadata } from "next";
import { getShizugawaHostedCheckout } from "@/lib/miyagi-united-payments";

export const dynamic = "force-dynamic";
import { SiteFrame } from "@/components/site-frame";
import { MiyagiUnitedProgramme } from "@/components/united-miyagi";

export const metadata: Metadata = {
  title: "RBA UNITED｜志津川育成合宿からRIZEHOPEへ",
  description: "志津川育成合宿は2027年2月6〜7日を予定。小4〜中3、募集予定上限30名。申込・決済受付中、施設受入条件は最終確認中。RIZEHOPEは条件調整中。",
  alternates: { canonical: "/ja/events/shizugawa-united-2027" },
};

export default function Page() {
  return <SiteFrame locale="ja"><MiyagiUnitedProgramme shizugawaPayable={getShizugawaHostedCheckout().open}/></SiteFrame>;
}
