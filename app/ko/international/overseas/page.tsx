import type { Metadata } from "next";
import { SiteFrame, localePath } from "@/components/site-frame";
import { OverseasRecruitment } from "@/components/overseas-recruitment";

export const metadata: Metadata = {
 title: "해외 원정 및 캠프｜RBA INTERNATIONAL",
 description: "해외 농구 원정, 육성 캠프 및 교류 무료 문의. 예약이나 결제가 아닙니다.",
 alternates: { canonical: "https://riotbasketballacademy.com/ko/international/overseas", languages: {"en":"https://riotbasketballacademy.com/international/overseas","ja":"https://riotbasketballacademy.com/ja/international/overseas","zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/international/overseas","ko":"https://riotbasketballacademy.com/ko/international/overseas","x-default":"https://riotbasketballacademy.com/international/overseas"} },
 openGraph: { title: "해외 원정 및 캠프｜RBA INTERNATIONAL", description: "해외 농구 원정, 육성 캠프 및 교류 무료 문의. 예약이나 결제가 아닙니다.", url: "https://riotbasketballacademy.com/ko/international/overseas", siteName:"Riot Basketball Academy", type:"website", images:[{url:"https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"}] },
};
export default async function Page({searchParams}:{searchParams:Promise<{programme?:string|string[]}>}){
 const requested=(await searchParams).programme;
 const initialProgramme=typeof requested==="string"?requested:undefined;
 return <SiteFrame locale="ko" languagePage="international/overseas"><div className="international-platform"><section className="international-hero section-pad"><a className="back-link" href={localePath("ko","international")}>← RBA INTERNATIONAL</a><p className="section-index inverse">RBA UNITED / PLAY THE WORLD</p><h1>해외 원정 및 캠프</h1><p>해외 농구 원정, 육성 캠프 및 교류 무료 문의. 예약이나 결제가 아닙니다.</p></section><OverseasRecruitment locale="ko" nativeEnabled={process.env.RBA_OVERSEAS_INTAKE_ENABLED==="true"} initialProgramme={initialProgramme}/></div></SiteFrame>;
}
