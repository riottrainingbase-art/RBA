import type { Metadata } from "next";
import { JapanYouthHoops } from "@/components/japan-youth-hoops";

export const metadata: Metadata = {
  title: "Japan Youth Hoops — 面向海外教练的会员计划 | Riot Basketball Academy",
  description:
    "面向日本以外地区的教练、篮球学院与家长的会员计划：免费指南《日本青少年篮球发展蓝图》、每周通讯、完整的接待实务手册，以及由仙台 Riot Basketball Academy 教练团队编写的八个模块教练课程。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-cn/international/japan-youth-hoops",
    languages: {
      "en": "https://riotbasketballacademy.com/international/japan-youth-hoops",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international/japan-youth-hoops",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international/japan-youth-hoops",
      "x-default": "https://riotbasketballacademy.com/international/japan-youth-hoops",
    },
  },
  openGraph: {
    title: "Japan Youth Hoops — 面向海外教练的会员计划",
    description: "日本如何培养年轻球员，每周与你分享。免费指南、实务手册与教练课程，来自仙台 Riot Basketball Academy。",
    url: "https://riotbasketballacademy.com/zh-cn/international/japan-youth-hoops",
    type: "website",
  },
};

export default function Page() {
  return <JapanYouthHoops locale="zh-cn" />;
}
