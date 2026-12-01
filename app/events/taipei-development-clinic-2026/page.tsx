import type { Metadata } from "next";
import { TaipeiClinic2026 } from "@/components/taipei-development-clinic-2026";
const url="https://taipei.riotbasketballacademy.com/events/taipei-development-clinic-2026";
export const metadata: Metadata = {
 title: "RBA × SPARTANS Taipei Development Clinics | December 11–13, 2026",
 description: "Dec 11 Tianmu sold out; Dec 12 Neihu and Dec 13 Linkou open per Dec 1 host announcement. Ages 7–15, NT$1,150 per session. Register and pay through SPARTANS.",
 alternates: {canonical:url,languages:{ja:"https://taipei.riotbasketballacademy.com/ja/events/taipei-development-clinic-2026","zh-Hant-TW":"https://taipei.riotbasketballacademy.com/zh-tw/events/taipei-development-clinic-2026",en:"https://taipei.riotbasketballacademy.com/events/taipei-development-clinic-2026"}},
 openGraph:{title:"RBA × SPARTANS Taipei Development Clinics | December 11–13, 2026",description:"Dec 11 Tianmu sold out; Dec 12 Neihu and Dec 13 Linkou open per Dec 1 host announcement. Ages 7–15, NT$1,150 per session. Register and pay through SPARTANS.",url,siteName:"Riot Basketball Academy × SPARTANS",type:"website"}
};
export default function Page(){return <TaipeiClinic2026 locale="en"/>;}
