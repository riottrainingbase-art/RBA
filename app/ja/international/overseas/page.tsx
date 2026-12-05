import type { Metadata } from "next";
import { SiteFrame, localePath } from "@/components/site-frame";
import { OverseasRecruitment } from "@/components/overseas-recruitment";

export const metadata: Metadata = {
 title: "海外遠征・海外キャンプ｜RBA INTERNATIONAL",
 description: "海外遠征・育成キャンプの無料相談。開催条件の確認後に正式募集をご案内します。",
 alternates: { canonical: "https://riotbasketballacademy.com/ja/international/overseas", languages: {"en":"https://riotbasketballacademy.com/international/overseas","ja":"https://riotbasketballacademy.com/ja/international/overseas","zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/international/overseas","ko":"https://riotbasketballacademy.com/ko/international/overseas","x-default":"https://riotbasketballacademy.com/international/overseas"} },
 openGraph: { title: "海外遠征・海外キャンプ｜RBA INTERNATIONAL", description: "海外遠征・育成キャンプの無料相談。開催条件の確認後に正式募集をご案内します。", url: "https://riotbasketballacademy.com/ja/international/overseas", siteName:"Riot Basketball Academy", type:"website", images:[{url:"https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"}] },
};
export default async function Page({searchParams}:{searchParams:Promise<{programme?:string|string[]}>}){
 const requested=(await searchParams).programme;
 const initialProgramme=typeof requested==="string"?requested:undefined;
 return <SiteFrame locale="ja" languagePage="international/overseas"><div className="international-platform"><section className="international-hero section-pad"><a className="back-link" href={localePath("ja","international")}>← RBA INTERNATIONAL</a><p className="section-index inverse">RBA UNITED / PLAY THE WORLD</p><h1>海外遠征・海外キャンプ</h1><p>海外遠征・育成キャンプの無料相談。開催条件の確認後に正式募集をご案内します。</p></section><OverseasRecruitment locale="ja" nativeEnabled={process.env.RBA_OVERSEAS_INTAKE_ENABLED==="true"} initialProgramme={initialProgramme}/></div></SiteFrame>;
}
