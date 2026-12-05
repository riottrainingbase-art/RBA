import type { Metadata } from "next";
import { SiteFrame, localePath } from "@/components/site-frame";
import { OverseasRecruitment } from "@/components/overseas-recruitment";

export const metadata: Metadata = {
 title: "Overseas tours & camps | RBA INTERNATIONAL",
 description: "Free enquiries for future overseas basketball tours, development camps and exchanges; no booking or payment.",
 alternates: { canonical: "https://riotbasketballacademy.com/international/overseas", languages: {"en":"https://riotbasketballacademy.com/international/overseas","ja":"https://riotbasketballacademy.com/ja/international/overseas","zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/international/overseas","ko":"https://riotbasketballacademy.com/ko/international/overseas","x-default":"https://riotbasketballacademy.com/international/overseas"} },
 openGraph: { title: "Overseas tours & camps | RBA INTERNATIONAL", description: "Free enquiries for future overseas basketball tours, development camps and exchanges; no booking or payment.", url: "https://riotbasketballacademy.com/international/overseas", siteName:"Riot Basketball Academy", type:"website", images:[{url:"https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"}] },
};
export default async function Page({searchParams}:{searchParams:Promise<{programme?:string|string[]}>}){
 const requested=(await searchParams).programme;
 const initialProgramme=typeof requested==="string"?requested:undefined;
 return <SiteFrame locale="en" languagePage="international/overseas"><div className="international-platform"><section className="international-hero section-pad"><a className="back-link" href={localePath("en","international")}>← RBA INTERNATIONAL</a><p className="section-index inverse">RBA UNITED / PLAY THE WORLD</p><h1>Overseas tours & camps</h1><p>Free enquiries for future overseas basketball tours, development camps and exchanges; no booking or payment.</p></section><OverseasRecruitment locale="en" nativeEnabled={process.env.RBA_OVERSEAS_INTAKE_ENABLED==="true"} initialProgramme={initialProgramme}/></div></SiteFrame>;
}
