import type { Metadata } from "next";
import { JapanExperienceLanding } from "@/components/japan-experience-landing";

export const metadata:Metadata={
 title:"Japan Basketball Team Visits & Training Camps | RBA JAPAN EXPERIENCE",
 description:"Plan youth basketball training camps, friendly games and team exchanges in Japan with RBA. Explore Chiba and Miyagi opportunities or request a custom team proposal. Free, non-binding enquiry.",
 alternates:{canonical:"https://riotbasketballacademy.com/international/japan-experience",languages:{"en":"https://riotbasketballacademy.com/international/japan-experience","ja":"https://riotbasketballacademy.com/ja/international/japan-experience","zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/international/japan-experience","ko":"https://riotbasketballacademy.com/ko/international/japan-experience","x-default":"https://riotbasketballacademy.com/international/japan-experience"}},
 openGraph:{title:"Japan Basketball Team Visits & Training Camps | RBA JAPAN EXPERIENCE",description:"Plan youth basketball training camps, friendly games and team exchanges in Japan with RBA. Explore Chiba and Miyagi opportunities or request a custom team proposal. Free, non-binding enquiry.",url:"https://riotbasketballacademy.com/international/japan-experience",type:"website",images:[{url:"/rba-court-hero.png"}]},
};
export default function Page(){return <JapanExperienceLanding locale="en" mode="visit"/>;}
