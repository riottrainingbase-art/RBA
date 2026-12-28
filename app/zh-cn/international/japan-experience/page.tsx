import type { Metadata } from "next";
import { JapanExperienceLanding } from "@/components/japan-experience-landing";

export const metadata:Metadata={
 title:"RBA JAPAN EXPERIENCE｜赴日篮球交流・文化体验",
 description:"为海外学校与球队提供日本篮球培育营、友谊赛和文化交流的免费洽询。",
 alternates:{canonical:"https://riotbasketballacademy.com/zh-cn/international/japan-experience",languages:{"en":"https://riotbasketballacademy.com/international/japan-experience","ja":"https://riotbasketballacademy.com/ja/international/japan-experience","zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international/japan-experience", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international/japan-experience","ko":"https://riotbasketballacademy.com/ko/international/japan-experience","x-default":"https://riotbasketballacademy.com/international/japan-experience"}},
 openGraph:{title:"RBA JAPAN EXPERIENCE｜赴日篮球交流・文化体验",description:"为海外学校与球队提供日本篮球培育营、友谊赛和文化交流的免费洽询。",url:"https://riotbasketballacademy.com/zh-cn/international/japan-experience",type:"website",images:[{url:"/rba-court-hero.png"}]},
};
export default function Page(){return <JapanExperienceLanding locale="zh-cn" mode="visit"/>;}
