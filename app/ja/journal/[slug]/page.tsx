import type {Metadata} from "next";
import {getPublicJournalPost,getExistingJournalLocales,journalAlternateLanguages} from "@/lib/public-content";
import {PublicJournalArticle} from "@/components/public-journal";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const p=await getPublicJournalPost("ja",slug);
  const found=await getExistingJournalLocales(slug);
  const existing=found.includes("ja")?found:[...found,"ja" as const];
  if(!p)return {title:"RBA JOURNAL"};
  const base="https://riotbasketballacademy.com";
  const url=base+"/ja"+"/journal/"+slug;
  const socialImage=p.hero_image_url?.startsWith("http")?p.hero_image_url:p.hero_image_url?.startsWith("/")?base+p.hero_image_url:base+"/rba-court-hero.png";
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
      locale:"ja_JP",
      type:"article",
      publishedTime:p.published_at||undefined,
      modifiedTime:p.reviewed_at||p.updated_at||undefined,
      authors:["Riot Basketball Academy"],
      images:[socialImage]
    },
    twitter:{card:"summary_large_image",title:p.title,description:p.standfirst,images:[socialImage]}
  };
}

export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  return <PublicJournalArticle locale="ja" slug={slug}/>;
}
