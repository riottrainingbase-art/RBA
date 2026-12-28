import type { Metadata } from "next";
import { JapanExperienceLanding } from "@/components/japan-experience-landing";

export const metadata:Metadata={
 title:"RBA JAPAN EXPERIENCE｜企业合作与赞助",
 description:"邀请旅行业者、饭店、教育机构、地方供应商和企业品牌合作支持赴日青少年篮球交流。",
 alternates:{canonical:"https://riotbasketballacademy.com/zh-cn/international/partner-with-us",languages:{"en":"https://riotbasketballacademy.com/international/partner-with-us","ja":"https://riotbasketballacademy.com/ja/international/partner-with-us","zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international/partner-with-us", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international/partner-with-us","ko":"https://riotbasketballacademy.com/ko/international/partner-with-us","x-default":"https://riotbasketballacademy.com/international/partner-with-us"}},
 openGraph:{title:"RBA JAPAN EXPERIENCE｜企业合作与赞助",description:"邀请旅行业者、饭店、教育机构、地方供应商和企业品牌合作支持赴日青少年篮球交流。",url:"https://riotbasketballacademy.com/zh-cn/international/partner-with-us",type:"website",images:[{url:"/rba-court-hero.png"}]},
};
export default function Page(){return <JapanExperienceLanding locale="zh-cn" mode="business"/>;}
