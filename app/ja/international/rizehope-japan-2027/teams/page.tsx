import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeTeamHub } from "@/components/rizehope-team-hub";

export const metadata: Metadata = {
 title: "出場チーム・参加・協賛｜RIZEHOPE JAPAN 2027 | RBA",
 description: "2027年2月27・28日、宮城県柴田町。RIZEHOPEの出場チーム発表、参加方法、海外・国内インターナショナルスクール、協賛相談。",
 alternates: { canonical: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027/teams", languages: { ja: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027/teams", en: "https://riotbasketballacademy.com/international/rizehope-japan-2027/teams" } }
};
export const dynamic = "force-dynamic";
export default function Page(){ return <SiteFrame locale="ja"><RizehopeTeamHub locale="ja"/></SiteFrame>; }
