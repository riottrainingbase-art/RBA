import type { Metadata } from "next";
import { JapanExperienceLanding } from "@/components/japan-experience-landing";
const title="RBA JAPAN EXPERIENCE | 일본 농구 팀 방문·육성 교류";
const description="해외 팀의 일본 농구 훈련, 교류 경기와 코치 교육을 위한 무료 상담. 예약과 결제는 별도입니다.";
export const metadata: Metadata={title,description,alternates:{canonical:"https://riotbasketballacademy.com/ko/international/japan-experience",languages:{"en":"https://riotbasketballacademy.com/international/japan-experience","ja":"https://riotbasketballacademy.com/ja/international/japan-experience","zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/international/japan-experience","ko":"https://riotbasketballacademy.com/ko/international/japan-experience","x-default":"https://riotbasketballacademy.com/international/japan-experience"}},openGraph:{title,description,url:"https://riotbasketballacademy.com/ko/international/japan-experience",type:"website",locale:"ko_KR",images:["/rba-court-hero.png"]}};
export default function Page(){return <JapanExperienceLanding locale="ko" mode="visit"/>;}
