import type { Metadata } from "next";
import { JapanYouthHoops } from "@/components/japan-youth-hoops";

export const metadata: Metadata = {
  title: "Japan Youth Hoops — 面向海外教練的會員計畫 | Riot Basketball Academy",
  description:
    "面向日本以外地區的教練、籃球學院與家長的會員計畫：免費指南《日本青少年籃球發展藍圖》、每週通訊、完整的接待實務手冊，以及由仙台 Riot Basketball Academy 教練團隊編寫的八個模組教練課程。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-tw/international/japan-youth-hoops",
    languages: {
      "en": "https://riotbasketballacademy.com/international/japan-youth-hoops",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international/japan-youth-hoops",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international/japan-youth-hoops",
      "x-default": "https://riotbasketballacademy.com/international/japan-youth-hoops",
    },
  },
  openGraph: {
    title: "Japan Youth Hoops — 面向海外教練的會員計畫",
    description: "日本如何培養年輕球員，每週與你分享。免費指南、實務手冊與教練課程，來自仙台 Riot Basketball Academy。",
    url: "https://riotbasketballacademy.com/zh-tw/international/japan-youth-hoops",
    type: "website",
  },
};

export default function Page() {
  return <JapanYouthHoops locale="zh-tw" />;
}
