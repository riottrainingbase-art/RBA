import type { Metadata } from "next";
import { ChinaJournal } from "@/components/china-editorial";
export const metadata: Metadata = {
  title:"青少年篮球训练与教练教育 · RBA JOURNAL 简体中文",
  description:"RBA简体中文免费专栏：青少年篮球训练、家长指南、教练教育、赴日篮球交流。",
  alternates:{canonical:"https://riotbasketballacademy.com/zh-cn/journal"},
  openGraph:{title:"RBA JOURNAL · 简体中文",description:"面向家长、球员、教练的青少年篮球培养文章。",url:"https://riotbasketballacademy.com/zh-cn/journal",locale:"zh_CN",siteName:"Riot Basketball Academy",type:"website",images:[{url:"https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"}]},
};
export default function Page(){return <ChinaJournal/>}
