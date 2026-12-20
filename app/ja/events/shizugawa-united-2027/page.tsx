import type { Metadata } from "next";
import { getShizugawaHostedCheckout } from "@/lib/miyagi-united-payments";

export const dynamic = "force-dynamic";
import { SiteFrame } from "@/components/site-frame";
import { MiyagiUnitedProgramme } from "@/components/united-miyagi";
import { LocationHeader, locationVisuals } from "@/components/location-header";

export const metadata: Metadata = {
  title: "RBA UNITED｜志津川育成合宿からRIZEHOPEへ",
  description: "志津川育成合宿は2027年2月6〜7日の育成合宿。施設側了承済み（主催者確認）、会場詳細は個別案内。小4〜中3、定員30名。申込・事前決済のご案内。",
  alternates: { canonical: "/ja/events/shizugawa-united-2027" },
};

export default function Page() {
  return <SiteFrame locale="ja"><LocationHeader {...locationVisuals.shizugawa}/><MiyagiUnitedProgramme shizugawaPayable={getShizugawaHostedCheckout().open}/></SiteFrame>;
}
