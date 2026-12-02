import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import { SiteFrame } from "@/components/site-frame";
import { MiyagiUnitedProgramme } from "@/components/united-miyagi";

export const metadata: Metadata = {
  title: "RBA UNITED｜志津川育成合宿からRIZEHOPEへ",
  description: "志津川育成合宿は2027年2月6〜7日開催予定・会場調整中。小4〜中3、定員30名予定。無料参加意向受付。RIZEHOPEは条件調整中。",
  alternates: { canonical: "/ja/events/shizugawa-united-2027" },
};

export default function Page() {
  return <SiteFrame locale="ja"><MiyagiUnitedProgramme/></SiteFrame>;
}
