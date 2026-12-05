import type { Metadata } from "next";
import { TaipeiClinic2026 } from "@/components/taipei-development-clinic-2026";
const url="https://taipei.riotbasketballacademy.com/zh-tw/events/taipei-development-clinic-2026";
export const metadata: Metadata = {
 title: "RBA × SPARTANS｜台北青少年籃球培育課程 12月11至13日",
 description: "12/11 天母已額滿；12/12 內湖、12/13 林口報名中（12月1日公告）。7–15 歲，每場 NT$1,150／人，報名及付款請洽 SPARTANS。",
 alternates: {canonical:url,languages:{ja:"https://taipei.riotbasketballacademy.com/ja/events/taipei-development-clinic-2026","zh-Hant-TW":"https://taipei.riotbasketballacademy.com/zh-tw/events/taipei-development-clinic-2026",en:"https://taipei.riotbasketballacademy.com/events/taipei-development-clinic-2026"}},
 openGraph:{title:"RBA × SPARTANS｜台北青少年籃球培育課程 12月11至13日",description:"12/11 天母已額滿；12/12 內湖、12/13 林口報名中（12月1日公告）。7–15 歲，每場 NT$1,150／人，報名及付款請洽 SPARTANS。",url,siteName:"Riot Basketball Academy × SPARTANS",type:"website"}
};
export default function Page(){return <TaipeiClinic2026 locale="zh-tw"/>;}
