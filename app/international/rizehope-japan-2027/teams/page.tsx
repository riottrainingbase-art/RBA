import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeTeamHub } from "@/components/rizehope-team-hub";

export const metadata: Metadata = {
 title: "Teams & Partners | RIZEHOPE JAPAN 2027 | RBA",
 description: "International U12 basketball exchange in Miyagi, 27–28 February 2027. Team announcements, application pathways and sponsorship.",
 alternates: { canonical: "https://riotbasketballacademy.com/international/rizehope-japan-2027/teams", languages: { ja: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027/teams", en: "https://riotbasketballacademy.com/international/rizehope-japan-2027/teams" } }
};
export const dynamic = "force-dynamic";
export default function Page(){ return <SiteFrame locale="en"><RizehopeTeamHub locale="en"/></SiteFrame>; }
