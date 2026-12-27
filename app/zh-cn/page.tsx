import type { Metadata } from "next";
import { ChinaHome } from "@/components/china-editorial";
export const metadata: Metadata = {
  title:"日本青少年篮球训练与交流 · RBA 简体中文",
  description:"了解日本RBA青少年篮球训练理念、教练教育和国际篮球交流。面向家长、球员和教练，阅读实用文章并咨询交流项目。",
  alternates:{canonical:"https://riotbasketballacademy.com/zh-cn"},
  openGraph:{title:"日本青少年篮球训练与交流 · RBA",description:"青少年篮球训练、教练教育与国际交流的简体中文入口。",url:"https://riotbasketballacademy.com/zh-cn",locale:"zh_CN",siteName:"Riot Basketball Academy",type:"website",images:[{url:"https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"}]},
};
export default function Page(){return <ChinaHome/>}
