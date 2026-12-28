import type {Metadata} from "next";
import {PublicCoachJournalHub} from "@/components/public-journal";

// Fetch published CMS content at request time instead of blocking the deployment.
export const dynamic = "force-dynamic";

export const metadata:Metadata={
  title:{absolute:"教练 JOURNAL｜从证据到训练设计 | RBA"},
  description:"把研究、FIBA/WABC指南与RBA现场解读分开阅读，并链接到训练设计、观察与回顾。",
  alternates:{
    canonical:"https://riotbasketballacademy.com/zh-cn/journal/coaches",
    languages:{
      en:"https://riotbasketballacademy.com/journal/coaches",
      ja:"https://riotbasketballacademy.com/ja/journal/coaches",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/journal/coaches", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/journal/coaches",
      ko:"https://riotbasketballacademy.com/ko/journal/coaches",
      "x-default":"https://riotbasketballacademy.com/journal/coaches"
    }
  },
  openGraph:{
    title:"教练 JOURNAL｜从证据到训练设计 | RBA",
    description:"把研究、FIBA/WABC指南与RBA现场解读分开阅读，并链接到训练设计、观察与回顾。",
    url:"https://riotbasketballacademy.com/zh-cn/journal/coaches",
    siteName:"Riot Basketball Academy",
    type:"website",
    images:["https://riotbasketballacademy.com/rba-court-hero.png"]
  },
  twitter:{card:"summary_large_image",title:"教练 JOURNAL｜从证据到训练设计 | RBA",description:"把研究、FIBA/WABC指南与RBA现场解读分开阅读，并链接到训练设计、观察与回顾。",images:["https://riotbasketballacademy.com/rba-court-hero.png"]}
};

export default function Page(){return <PublicCoachJournalHub locale="zh-cn"/>;}
