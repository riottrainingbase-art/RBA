import type { Metadata } from "next";
import { TaipeiClinic2026 } from "@/components/taipei-development-clinic-2026";
const url="https://taipei.riotbasketballacademy.com/events/taipei-development-clinic-2026";
export const metadata: Metadata = {
 title: "RBA × SPARTANS Taipei Development Clinics | December 11–13, 2026",
 description: "Held in Taipei on 11–13 December 2026 and concluded. Ages 7–15, NT$1,150 per session (fee at the time of the event). Registration was handled by SPARTANS.",
 alternates: {canonical:url,languages:{ja:"https://taipei.riotbasketballacademy.com/ja/events/taipei-development-clinic-2026","zh-Hant-TW":"https://taipei.riotbasketballacademy.com/zh-tw/events/taipei-development-clinic-2026",en:"https://taipei.riotbasketballacademy.com/events/taipei-development-clinic-2026"}},
 openGraph:{title:"RBA × SPARTANS Taipei Development Clinics | December 11–13, 2026",description:"Held in Taipei on 11–13 December 2026 and concluded. Ages 7–15, NT$1,150 per session (fee at the time of the event). Registration was handled by SPARTANS.",url,siteName:"Riot Basketball Academy × SPARTANS",type:"website"}
};
export default function Page(){return <TaipeiClinic2026 locale="en"/>;}
