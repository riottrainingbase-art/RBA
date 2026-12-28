import type { Metadata } from "next";
import { GovernanceLocalizedSummary } from "@/components/governance-localized-summary";
export const metadata:Metadata={title:"团体概要与治理原则｜RBA",description:"RBA非营利宗旨、现行规章及未生效的改订草案。",alternates:{canonical:"https://riotbasketballacademy.com/zh-cn/about/governance",languages:{"en":"https://riotbasketballacademy.com/about/governance","ja":"https://riotbasketballacademy.com/ja/about/governance","zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/about/governance", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/about/governance","ko":"https://riotbasketballacademy.com/ko/about/governance"}}};
export default function Page(){return <GovernanceLocalizedSummary locale="zh-cn"/>;}
