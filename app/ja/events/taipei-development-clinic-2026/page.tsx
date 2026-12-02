import type { Metadata } from "next";
import { TaipeiClinic2026 } from "@/components/taipei-development-clinic-2026";
const url="https://taipei.riotbasketballacademy.com/ja/events/taipei-development-clinic-2026";
export const metadata: Metadata = {
 title: "RBA × SPARTANS｜台北育成クリニック 2026年12月11〜13日",
 description: "12/11天母は満員。12/12内湖・12/13林口は募集中（12/1主催者発表）。7〜15歳、1回NT$1,150。正式申込・決済はSPARTANSへ。",
 alternates: {canonical:url,languages:{ja:"https://taipei.riotbasketballacademy.com/ja/events/taipei-development-clinic-2026","zh-Hant-TW":"https://taipei.riotbasketballacademy.com/zh-tw/events/taipei-development-clinic-2026",en:"https://taipei.riotbasketballacademy.com/events/taipei-development-clinic-2026"}},
 openGraph:{title:"RBA × SPARTANS｜台北育成クリニック 2026年12月11〜13日",description:"12/11天母は満員。12/12内湖・12/13林口は募集中（12/1主催者発表）。7〜15歳、1回NT$1,150。正式申込・決済はSPARTANSへ。",url,siteName:"Riot Basketball Academy × SPARTANS",type:"website"}
};
export default function Page(){return <TaipeiClinic2026 locale="ja"/>;}
