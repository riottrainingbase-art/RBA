import type { Metadata } from "next";
import { TaipeiClinic2026 } from "@/components/taipei-development-clinic-2026";
const url="https://taipei.riotbasketballacademy.com/ja/events/taipei-development-clinic-2026";
export const metadata: Metadata = {
 title: "RBA × SPARTANS｜台北育成クリニック 2026年12月11〜13日",
 description: "2026年12月11〜13日に台北で開催し、終了しました。7〜15歳、1回NT$1,150（開催時の参加費）。申込・決済はSPARTANSが担当しました。",
 alternates: {canonical:url,languages:{ja:"https://taipei.riotbasketballacademy.com/ja/events/taipei-development-clinic-2026","zh-Hant-TW":"https://taipei.riotbasketballacademy.com/zh-tw/events/taipei-development-clinic-2026",en:"https://taipei.riotbasketballacademy.com/events/taipei-development-clinic-2026"}},
 openGraph:{title:"RBA × SPARTANS｜台北育成クリニック 2026年12月11〜13日",description:"2026年12月11〜13日に台北で開催し、終了しました。7〜15歳、1回NT$1,150（開催時の参加費）。申込・決済はSPARTANSが担当しました。",url,siteName:"Riot Basketball Academy × SPARTANS",type:"website"}
};
export default function Page(){return <TaipeiClinic2026 locale="ja"/>;}
