import type {Metadata} from "next";
import {getPublicJournalPost,getExistingJournalLocales,journalAlternateLanguages} from "@/lib/public-content";
import {PublicJournalArticle} from "@/components/public-journal";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const p=await getPublicJournalPost("zh-cn",slug);
  const found=await getExistingJournalLocales(slug);
  const existing=found.includes("zh-cn")?found:[...found,"zh-cn" as const];
  if(!p)return {title:"RBA JOURNAL"};
  const base="https://riotbasketballacademy.com";
  const url=base+"/zh-cn"+"/journal/"+slug;
  return {
    title:p.title,
    description:p.standfirst,
    alternates:{
      canonical:url,
      languages:journalAlternateLanguages(slug,existing)
    },
    openGraph:{
      title:p.title,
      description:p.standfirst,
      url,
      siteName:"Riot Basketball Academy",
      locale:"zh_CN",
      type:"article",
      publishedTime:p.published_at||undefined,
      modifiedTime:p.reviewed_at||p.updated_at||undefined,
      authors:["Riot Basketball Academy"],
      images:["https://riotbasketballacademy.com/rba-court-hero.png"]
    },
    twitter:{card:"summary_large_image",title:p.title,description:p.standfirst,images:["https://riotbasketballacademy.com/rba-court-hero.png"]}
  };
}

export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  return <PublicJournalArticle locale="zh-cn" slug={slug}/>;
}
