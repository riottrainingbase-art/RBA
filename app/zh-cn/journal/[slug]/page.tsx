import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChinaArticleView } from "@/components/china-editorial";
import { chinaArticleFor, chinaArticlePath, chinaArticles, chinaTranslatedSlug } from "@/lib/china-journal";
const base="https://riotbasketballacademy.com";
export function generateStaticParams(){return chinaArticles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const article=chinaArticleFor(slug);
  if(!article)return {title:"未找到文章",robots:{index:false,follow:false}};
  const url=base+chinaArticlePath(slug);
  return {
    title:article.title+" | RBA JOURNAL",
    description:article.description,
    alternates:{canonical:url,...(slug===chinaTranslatedSlug?{languages:{"zh-Hans":url,ja:base+"/ja/journal/"+slug}}:{})},
    openGraph:{title:article.title,description:article.description,url,locale:"zh_CN",siteName:"Riot Basketball Academy",type:"article",authors:["Riot Basketball Academy"],images:[{url:base+"/rba-definitive/assets/og-platform.png"}]},
    twitter:{card:"summary_large_image",title:article.title,description:article.description,images:[base+"/rba-definitive/assets/og-platform.png"]},
  }
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const article=chinaArticleFor(slug);
  if(!article)notFound();
  return <ChinaArticleView article={article}/>;
}
