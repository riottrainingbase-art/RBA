import type { Metadata } from "next";
import { JapanExperienceLanding } from "@/components/japan-experience-landing";
const title="RBA JAPAN EXPERIENCE | 기업·여행 사업자·후원 협력";
const description="일본 농구 교류를 위한 적격 여행 사업자, 지역 기업 및 후원사와의 협력 상담.";
export const metadata: Metadata={title,description,alternates:{canonical:"https://riotbasketballacademy.com/ko/international/partner-with-us",languages:{"en":"https://riotbasketballacademy.com/international/partner-with-us","ja":"https://riotbasketballacademy.com/ja/international/partner-with-us","zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/international/partner-with-us","ko":"https://riotbasketballacademy.com/ko/international/partner-with-us","x-default":"https://riotbasketballacademy.com/international/partner-with-us"}},openGraph:{title,description,url:"https://riotbasketballacademy.com/ko/international/partner-with-us",type:"website",locale:"ko_KR",images:["/rba-court-hero.png"]}};
export default function Page(){return <JapanExperienceLanding locale="ko" mode="business"/>;}
